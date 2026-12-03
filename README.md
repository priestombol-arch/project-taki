# Project Taki — 30-Day AI Execution & Accountability App

Project Taki is a 30-day AI skills-to-income execution and accountability web application built for the December 2–31, 2026 challenge window.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
- **Backend:** Supabase (Auth, PostgreSQL, Row Level Security, Storage, RPC/Triggers)
- **Hosting:** GitHub + Vercel

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your Supabase URL and Anon Key:
   ```bash
   cp .env.example .env.local
   ```
   > **Security note:** Never put `SUPABASE_SERVICE_ROLE_KEY` in `VITE_*` variables or commit `.env*` files.

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Type-check and build**
   ```bash
   npm run build
   ```

## Supabase Setup

Run the SQL files in order via the Supabase SQL Editor or Supabase CLI:

1. `supabase/migrations/001_initial_schema.sql` — Core tables & constraints
2. `supabase/migrations/002_rls_policies.sql` — Row Level Security policies & storage buckets
3. `supabase/migrations/003_functions.sql` — Trusted scoring triggers, streak view, and leaderboard RPC
4. `supabase/seed/001_tracks.sql` — The 3 core tracks
5. `supabase/seed/002_challenge_days.sql` — Dec 2–31, 2026 (30 days)
6. `supabase/seed/003_tasks.sql` — Full 30-day roadmap tasks for all 3 tracks
7. `supabase/seed/004_resources.sql` — Curated YouTube search resources

### Storage Buckets

`002_rls_policies.sql` configures two buckets:
- `task-evidence` (**private**): Participant screenshots stored under `{user_id}/{task_id}/{submission_id}/{filename}`.
- `avatars` (**public read / owner write**): Participant profile images stored under `{user_id}/{filename}`.

### Configurable Open Product Decisions

Pending founder confirmation, the following are configurable without code rewrites:
- **Evidence verification policy (`VITE_EVIDENCE_POLICY`):** `auto_accept` (MVP default, clearly disclosed as a submission record) vs `admin_review` (requires an admin row in `user_roles`).
- **Canonical challenge timezone (`VITE_CHALLENGE_TIMEZONE`):** Defaults to `Europe/London` and is enforced server-side in SQL RPCs via `challenge_config`.
- **Streak rule (`VITE_STREAK_RULE`):** Isolated in `get_participant_streak()` SQL function (defaults to >= 1 approved task per scheduled day).
- **Closed-app Web Push:** Settings UI explicitly flags closed-app push delivery as pending VAPID/scheduled sender setup unless push infrastructure is configured.

## Deployment (Vercel)

1. Push repository to GitHub.
2. Import repository in Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings -> Environment Variables.
4. `vercel.json` handles SPA client-side routing rewrites automatically.
5. Configure your Vercel production URL in Supabase Auth -> URL Configuration (`Site URL` and `Redirect URLs`).
