-- 003_functions.sql
-- Project Taki — Trusted server-side scoring, approval, streak, and leaderboard functions

-- ---------------------------------------------------------------------------
-- 1. Automatic acceptance (when challenge_config.evidence_policy = 'auto_accept')
--    Runs BEFORE INSERT / UPDATE so client still inserts status='pending'
-- ---------------------------------------------------------------------------
create or replace function public.apply_evidence_policy()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_policy text;
begin
  select evidence_policy into v_policy
  from public.challenge_config
  where id = 1;

  if new.status = 'pending' and v_policy = 'auto_accept' then
    new.status := 'approved';
    new.reviewed_at := now();
    new.review_note := 'Automatically accepted as screenshot submission record.';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_apply_evidence_policy on public.task_submissions;
create trigger trg_apply_evidence_policy
before insert or update on public.task_submissions
for each row execute function public.apply_evidence_policy();

-- ---------------------------------------------------------------------------
-- 2. Atomic point awarding on approval (duplicate-award protected)
-- ---------------------------------------------------------------------------
create or replace function public.award_points_on_approval()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_points integer;
begin
  if new.status = 'approved' and (tg_op = 'INSERT' or old.status is distinct from 'approved') then
    select points_value into v_points
    from public.tasks
    where id = new.task_id;

    insert into public.point_ledger (user_id, task_id, submission_id, points)
    values (new.user_id, new.task_id, new.id, coalesce(v_points, 5))
    on conflict (user_id, task_id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_award_points_on_approval on public.task_submissions;
create trigger trg_award_points_on_approval
after insert or update on public.task_submissions
for each row execute function public.award_points_on_approval();

-- ---------------------------------------------------------------------------
-- 3. Admin review RPC (explicit role check)
-- ---------------------------------------------------------------------------
create or replace function public.review_submission(
  p_submission_id uuid,
  p_decision text,
  p_review_note text default null
)
returns public.task_submissions
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.task_submissions;
begin
  if not public.is_admin() then
    raise exception 'Unauthorized: administrator access required';
  end if;

  if p_decision not in ('approved', 'rejected') then
    raise exception 'Invalid decision: must be approved or rejected';
  end if;

  update public.task_submissions
  set
    status = p_decision,
    reviewed_at = now(),
    reviewed_by = auth.uid(),
    review_note = nullif(trim(coalesce(p_review_note, '')), '')
  where id = p_submission_id
  returning * into v_row;

  if not found then
    raise exception 'Submission not found';
  end if;

  return v_row;
end;
$$;

-- ---------------------------------------------------------------------------
-- 4. Public Leaderboard RPC (exposes ONLY public fields + confirmed points)
--    Provisional tie-break: earliest timestamp at which score was reached
-- ---------------------------------------------------------------------------
create or replace function public.get_leaderboard(p_limit integer default 100)
returns table (
  rank bigint,
  user_id uuid,
  username text,
  first_name text,
  avatar_path text,
  track_slug text,
  track_name text,
  total_points bigint,
  completed_tasks bigint,
  last_award_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  with totals as (
    select
      p.id as user_id,
      p.username,
      p.first_name,
      p.avatar_path,
      tr.slug as track_slug,
      tr.name as track_name,
      coalesce(sum(pl.points), 0)::bigint as total_points,
      count(pl.id)::bigint as completed_tasks,
      max(pl.created_at) as last_award_at
    from public.profiles p
    join public.tracks tr on tr.id = p.selected_track_id
    left join public.point_ledger pl on pl.user_id = p.id
    group by p.id, p.username, p.first_name, p.avatar_path, tr.slug, tr.name
  )
  select
    row_number() over (
      order by total_points desc, last_award_at asc nulls last, username asc
    ) as rank,
    user_id,
    username,
    first_name,
    avatar_path,
    track_slug,
    track_name,
    total_points,
    completed_tasks,
    last_award_at
  from totals
  order by rank asc
  limit greatest(1, least(p_limit, 500));
$$;

-- ---------------------------------------------------------------------------
-- 5. Participant Streak & Score Summary RPC (isolated streak logic)
-- ---------------------------------------------------------------------------
create or replace function public.get_participant_stats(p_user_id uuid default auth.uid())
returns table (
  total_points bigint,
  completed_tasks bigint,
  current_streak integer,
  longest_streak integer,
  canonical_today date,
  active_day_number integer
)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_tz text;
  v_rule text;
  v_today date;
  v_active_day integer;
  v_total_points bigint := 0;
  v_completed_tasks bigint := 0;
  v_curr_streak integer := 0;
  v_longest_streak integer := 0;
  v_running integer := 0;
  v_prev_day integer := null;
  v_rec record;
begin
  if p_user_id is null or (p_user_id <> auth.uid() and not public.is_admin()) then
    raise exception 'Unauthorized';
  end if;

  select canonical_timezone, streak_rule
  into v_tz, v_rule
  from public.challenge_config
  where id = 1;

  v_today := (now() at time zone coalesce(v_tz, 'Europe/London'))::date;

  select cd.day_number into v_active_day
  from public.challenge_days cd
  where cd.scheduled_date = v_today
  limit 1;

  select coalesce(sum(pl.points), 0), count(pl.id)
  into v_total_points, v_completed_tasks
  from public.point_ledger pl
  where pl.user_id = p_user_id;

  -- Configurable streak calculation (default: at_least_one_task per scheduled day)
  for v_rec in
    select distinct cd.day_number, cd.scheduled_date
    from public.point_ledger pl
    join public.tasks t on t.id = pl.task_id
    join public.challenge_days cd on cd.id = t.challenge_day_id
    where pl.user_id = p_user_id
      and cd.scheduled_date <= v_today
    order by cd.day_number asc
  loop
    if v_prev_day is null or v_rec.day_number = v_prev_day + 1 then
      v_running := v_running + 1;
    else
      v_running := 1;
    end if;

    if v_running > v_longest_streak then
      v_longest_streak := v_running;
    end if;

    v_prev_day := v_rec.day_number;
  end loop;

  -- Current streak stays active if last completed day is today or yesterday (challenge day)
  if v_prev_day is not null then
    select
      case
        when exists (
          select 1 from public.challenge_days cd
          where cd.day_number = v_prev_day
            and cd.scheduled_date >= (v_today - interval '1 day')::date
        ) then v_running
        else 0
      end
    into v_curr_streak;
  end if;

  return query
  select
    v_total_points,
    v_completed_tasks,
    v_curr_streak,
    v_longest_streak,
    v_today,
    v_active_day;
end;
$$;

-- ---------------------------------------------------------------------------
-- 6. Public Share Card lookup by non-guessable token (public fields only)
-- ---------------------------------------------------------------------------
create or replace function public.get_public_participation_card(p_share_token uuid)
returns table (
  first_name text,
  username text,
  avatar_path text,
  track_name text,
  total_points bigint
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.first_name,
    p.username,
    p.avatar_path,
    tr.name as track_name,
    coalesce(sum(pl.points), 0)::bigint as total_points
  from public.profiles p
  join public.tracks tr on tr.id = p.selected_track_id
  left join public.point_ledger pl on pl.user_id = p.id
  where p.public_share_token = p_share_token
  group by p.first_name, p.username, p.avatar_path, tr.name;
$$;
