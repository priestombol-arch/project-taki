-- 002_rls_policies.sql
-- Project Taki — Row Level Security policies and Storage bucket protections

-- Helper to verify admin role safely without RLS recursion
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

-- Enable RLS across all tables
alter table public.challenge_config enable row level security;
alter table public.tracks enable row level security;
alter table public.profiles enable row level security;
alter table public.challenge_days enable row level security;
alter table public.tasks enable row level security;
alter table public.task_submissions enable row level security;
alter table public.point_ledger enable row level security;
alter table public.resources enable row level security;
alter table public.notification_preferences enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.user_roles enable row level security;

-- ---------------------------------------------------------------------------
-- challenge_config
-- ---------------------------------------------------------------------------
drop policy if exists "Authenticated users can read challenge_config" on public.challenge_config;
create policy "Authenticated users can read challenge_config"
  on public.challenge_config for select
  to authenticated
  using (true);

drop policy if exists "Admins can update challenge_config" on public.challenge_config;
create policy "Admins can update challenge_config"
  on public.challenge_config for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- tracks
-- ---------------------------------------------------------------------------
drop policy if exists "Anyone authenticated can read active tracks" on public.tracks;
create policy "Anyone authenticated can read active tracks"
  on public.tracks for select
  to authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admins manage tracks" on public.tracks;
create policy "Admins manage tracks"
  on public.tracks for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- profiles (own profile only; public leaderboard uses get_leaderboard() RPC)
-- ---------------------------------------------------------------------------
drop policy if exists "Users read own profile or admin" on public.profiles;
create policy "Users read own profile or admin"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile"
  on public.profiles for insert
  to authenticated
  with check (id = auth.uid());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (
    id = auth.uid()
    and (
      -- Respect configurable track-change policy
      selected_track_id = (select p.selected_track_id from public.profiles p where p.id = auth.uid())
      or (select c.allow_track_change from public.challenge_config c where c.id = 1) = true
    )
  );

-- ---------------------------------------------------------------------------
-- challenge_days
-- ---------------------------------------------------------------------------
drop policy if exists "Authenticated read published challenge_days" on public.challenge_days;
create policy "Authenticated read published challenge_days"
  on public.challenge_days for select
  to authenticated
  using (is_published = true or public.is_admin());

drop policy if exists "Admins manage challenge_days" on public.challenge_days;
create policy "Admins manage challenge_days"
  on public.challenge_days for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- tasks (only common tasks or tasks matching participant's selected track)
-- ---------------------------------------------------------------------------
drop policy if exists "Participants read own track and common published tasks" on public.tasks;
create policy "Participants read own track and common published tasks"
  on public.tasks for select
  to authenticated
  using (
    public.is_admin()
    or (
      is_published = true
      and (
        track_id is null
        or track_id = (select p.selected_track_id from public.profiles p where p.id = auth.uid())
      )
    )
  );

drop policy if exists "Admins manage tasks" on public.tasks;
create policy "Admins manage tasks"
  on public.tasks for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- task_submissions (strict server-side date & ownership validation)
-- ---------------------------------------------------------------------------
drop policy if exists "Participants read own submissions or admin" on public.task_submissions;
create policy "Participants read own submissions or admin"
  on public.task_submissions for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Participants insert eligible pending submission" on public.task_submissions;
create policy "Participants insert eligible pending submission"
  on public.task_submissions for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and status = 'pending'
    and reviewed_at is null
    and reviewed_by is null
    and review_note is null
    and evidence_path like (auth.uid()::text || '/' || task_id::text || '/%')
    and exists (
      select 1
      from public.tasks t
      join public.challenge_days cd on cd.id = t.challenge_day_id
      join public.profiles p on p.id = auth.uid()
      cross join public.challenge_config cfg
      where t.id = task_id
        and t.is_published = true
        and cd.is_published = true
        and (t.track_id is null or t.track_id = p.selected_track_id)
        and cd.scheduled_date <= (now() at time zone cfg.canonical_timezone)::date
        and cfg.id = 1
    )
  );

drop policy if exists "Participants can resubmit only rejected submissions" on public.task_submissions;
create policy "Participants can resubmit only rejected submissions"
  on public.task_submissions for update
  to authenticated
  using (user_id = auth.uid() and status = 'rejected')
  with check (
    user_id = auth.uid()
    and status = 'pending'
    and reviewed_at is null
    and reviewed_by is null
    and review_note is null
    and evidence_path like (auth.uid()::text || '/' || task_id::text || '/%')
  );

drop policy if exists "Admins can review submissions" on public.task_submissions;
create policy "Admins can review submissions"
  on public.task_submissions for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- point_ledger (read own rows; NO client-side insert/update/delete)
-- ---------------------------------------------------------------------------
drop policy if exists "Users read own point_ledger or admin" on public.point_ledger;
create policy "Users read own point_ledger or admin"
  on public.point_ledger for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------------------------
-- resources
-- ---------------------------------------------------------------------------
drop policy if exists "Authenticated read published resources" on public.resources;
create policy "Authenticated read published resources"
  on public.resources for select
  to authenticated
  using (is_published = true or public.is_admin());

drop policy if exists "Admins manage resources" on public.resources;
create policy "Admins manage resources"
  on public.resources for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- notification_preferences & push_subscriptions
-- ---------------------------------------------------------------------------
drop policy if exists "Users manage own notification preferences" on public.notification_preferences;
create policy "Users manage own notification preferences"
  on public.notification_preferences for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "Users manage own push subscriptions" on public.push_subscriptions;
create policy "Users manage own push subscriptions"
  on public.push_subscriptions for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- user_roles
-- ---------------------------------------------------------------------------
drop policy if exists "Users read own role" on public.user_roles;
create policy "Users read own role"
  on public.user_roles for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------------------------
-- Supabase Storage Buckets & Policies
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('task-evidence', 'task-evidence', false, 10485760, array['image/png', 'image/jpeg', 'image/webp', 'image/gif']),
  ('avatars', 'avatars', true, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Private evidence bucket: user can upload/read/delete inside {user_id}/...; admins can read all
drop policy if exists "Users upload own task evidence" on storage.objects;
create policy "Users upload own task evidence"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'task-evidence'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users read own task evidence or admin" on storage.objects;
create policy "Users read own task evidence or admin"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'task-evidence'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

drop policy if exists "Users delete own task evidence" on storage.objects;
create policy "Users delete own task evidence"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'task-evidence'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Avatars bucket: public read; owner-only upload/update/delete inside {user_id}/...
drop policy if exists "Anyone can view avatars" on storage.objects;
create policy "Anyone can view avatars"
  on storage.objects for select
  to public
  using (bucket_id = 'avatars');

drop policy if exists "Users upload own avatar" on storage.objects;
create policy "Users upload own avatar"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users update own avatar" on storage.objects;
create policy "Users update own avatar"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users delete own avatar" on storage.objects;
create policy "Users delete own avatar"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
