-- 001_initial_schema.sql
-- Project Taki — Core relational schema, constraints, and indexes

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. Challenge Configuration (single-row config for open product decisions)
-- ---------------------------------------------------------------------------
create table if not exists public.challenge_config (
  id integer primary key default 1 check (id = 1),
  start_date date not null default date '2026-12-02',
  total_days integer not null default 30 check (total_days > 0),
  canonical_timezone text not null default 'Europe/London',
  evidence_policy text not null default 'auto_accept' check (evidence_policy in ('auto_accept', 'admin_review')),
  streak_rule text not null default 'at_least_one_task' check (streak_rule in ('at_least_one_task', 'all_daily_tasks')),
  allow_track_change boolean not null default false,
  points_per_task integer not null default 5 check (points_per_task > 0),
  updated_at timestamptz not null default now()
);

insert into public.challenge_config (id) values (1) on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- 2. Tracks
-- ---------------------------------------------------------------------------
create table if not exists public.tracks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 3. Profiles (linked 1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null check (char_length(trim(first_name)) between 1 and 50),
  username text not null unique check (username ~ '^[a-z0-9_]{3,24}$'),
  selected_track_id uuid not null references public.tracks(id),
  skill_level text not null check (skill_level in ('beginner', 'intermediate', 'advanced')),
  daily_time_commitment text not null check (daily_time_commitment in ('under_1h', '1_to_2h', '2_to_3h', '3h_plus')),
  avatar_path text,
  public_share_token uuid not null unique default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Normalize username to lowercase before insert/update
create or replace function public.normalize_profile_username()
returns trigger
language plpgsql
as $$
begin
  new.username := lower(trim(new.username));
  new.first_name := trim(new.first_name);
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_normalize on public.profiles;
create trigger trg_profiles_normalize
before insert or update on public.profiles
for each row execute function public.normalize_profile_username();

-- ---------------------------------------------------------------------------
-- 4. Challenge Days (30 days: Dec 2 – Dec 31, 2026)
-- ---------------------------------------------------------------------------
create table if not exists public.challenge_days (
  id uuid primary key default gen_random_uuid(),
  day_number integer not null unique check (day_number between 1 and 30),
  scheduled_date date not null unique,
  title text not null,
  overview text not null,
  phase text not null,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 5. Tasks
-- ---------------------------------------------------------------------------
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  challenge_day_id uuid not null references public.challenge_days(id) on delete cascade,
  track_id uuid references public.tracks(id) on delete cascade, -- NULL = common task across all tracks
  title text not null,
  instructions text not null,
  category text not null check (category in ('learning', 'portfolio', 'outbound', 'practice', 'execution', 'recording')),
  estimated_minutes integer check (estimated_minutes is null or estimated_minutes > 0),
  resource_url text check (resource_url is null or resource_url ~ '^https?://'),
  points_value integer not null default 5 check (points_value = 5),
  requires_screenshot boolean not null default true,
  sort_order integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_tasks_day_track on public.tasks (challenge_day_id, track_id, sort_order);

-- ---------------------------------------------------------------------------
-- 6. Task Submissions
-- ---------------------------------------------------------------------------
create table if not exists public.task_submissions (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  evidence_path text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id),
  review_note text,
  unique (task_id, user_id)
);

create index if not exists idx_submissions_user_status on public.task_submissions (user_id, status);
create index if not exists idx_submissions_status_submitted on public.task_submissions (status, submitted_at);

-- ---------------------------------------------------------------------------
-- 7. Point Ledger (append-only trusted scoring source of truth)
-- ---------------------------------------------------------------------------
create table if not exists public.point_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  task_id uuid not null references public.tasks(id) on delete cascade,
  submission_id uuid not null references public.task_submissions(id) on delete cascade,
  points integer not null check (points > 0),
  created_at timestamptz not null default now(),
  unique (user_id, task_id)
);

create index if not exists idx_point_ledger_user on public.point_ledger (user_id, created_at);

-- ---------------------------------------------------------------------------
-- 8. Resources (Curated YouTube search & guide library)
-- ---------------------------------------------------------------------------
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  track_id uuid references public.tracks(id) on delete cascade, -- NULL = shared across all tracks
  topic text not null,
  url text not null check (url ~ '^https?://'),
  resource_type text not null default 'youtube_search',
  is_published boolean not null default true,
  sort_order integer not null default 1,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 9. Notification Preferences & Web Push Subscriptions
-- ---------------------------------------------------------------------------
create table if not exists public.notification_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  push_enabled boolean not null default false,
  timezone text not null default 'Europe/London',
  reminder_slots jsonb not null default '["09:00", "14:00", "19:30"]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 10. User Roles (Administrator access control)
-- ---------------------------------------------------------------------------
create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'participant' check (role in ('participant', 'admin')),
  created_at timestamptz not null default now()
);
