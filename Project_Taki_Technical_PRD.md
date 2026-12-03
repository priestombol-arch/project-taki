# PROJECT TAKI — Technical Product Requirements Document

**Document type:** Technical PRD / Engineering implementation brief  
**Product:** Project Taki  
**Application:** Responsive web app  
**Target challenge dates:** December 2–31, 2026  
**Intended stack from founder notes:** Antigravity, JavaScript, Supabase, GitHub, Vercel

---

## 1. Purpose

This document translates the Project Taki product requirements into an implementable technical plan. It defines the application architecture, data model, authentication, task and evidence workflows, scoring, leaderboard, storage, access control, deployment, and technical acceptance tests.

The product must be implemented as a real full-stack application. Do not use client-only mock data for authentication, task completion, points, evidence, or leaderboard functionality.

---

## 2. Recommended architecture

### Front end

- Responsive web application built with JavaScript.
- Use a maintainable component-based framework supported by the selected Antigravity project setup.
- Use a shared design system for typography, colours, spacing, cards, buttons, forms, and status states.
- Use client-side routing for the main application areas.
- Use the Supabase client only for operations permitted by the authenticated user's session and database policies.

The precise framework (for example, React with a suitable build tool) should be selected once the existing project environment is inspected. Do not assume an existing codebase or overwrite one without checking it.

### Backend and managed services

Use Supabase for:
- Authentication.
- PostgreSQL database.
- Screenshot evidence storage.
- Row Level Security.
- Database functions/triggers for trusted scoring operations.
- Optional Realtime updates for leaderboard/progress where useful.

### Source control and hosting

- GitHub: source-code repository and version history.
- Vercel: production hosting and deployment.
- Configure environment variables in the hosting platform.
- Never commit secrets or service-role keys.

### High-level architecture

```text
Participant browser
       |
       v
Project Taki web application
       |
       +------ Supabase Auth
       |
       +------ Supabase PostgreSQL
       |          |
       |          +-- profiles
       |          +-- tracks
       |          +-- challenge days
       |          +-- tasks
       |          +-- submissions
       |          +-- point ledger
       |          +-- notification preferences
       |
       +------ Supabase Storage
       |          |
       |          +-- private task-evidence bucket
       |          +-- profile image bucket
       |
       +------ Web Push service (if implemented)

GitHub repository ---> Vercel deployment
```

---

## 3. Roles and permissions

### Participant

Can:
- Sign up/sign in.
- Create and update their own permitted profile fields.
- Select a track during onboarding.
- Read published challenge days, tasks, and resources.
- Upload evidence for their own tasks.
- View their own submission statuses and points.
- View public leaderboard information.
- Manage their notification preferences.
- Generate/view their own participation card.

Cannot:
- Change their score directly.
- Confirm their own submission if review is required.
- Edit another participant's profile or submissions.
- Access another participant's private evidence files.
- Edit challenge tasks, dates, or published resources.

### Administrator

Can:
- View participant submissions for review, if manual review is enabled.
- Approve or reject a submission.
- Provide a rejection reason.
- Manage challenge content and task publication if an admin CMS is included.
- View operational information required to manage the challenge.

Admin access must be enforced server-side/database-side, not only by hiding UI controls.

---

## 4. Authentication and onboarding

Use Supabase Auth. The precise sign-in provider should be confirmed; the earlier planning concept mentioned Gmail/Google sign-in.

### Onboarding fields

Persist:
- `first_name`
- `username`
- `selected_track_id`
- `skill_level`
- `daily_time_commitment`
- `profile_image_path` (optional)

The notes indicate a daily time commitment of around 1–2 hours. Store the participant's selected answer rather than hardcoding it.

### Onboarding flow

1. User signs in.
2. Application checks whether a profile/onboarding record exists.
3. If onboarding is incomplete, show the onboarding flow.
4. Validate required fields.
5. Save the profile linked to the authenticated Supabase user ID.
6. Route the participant to the dashboard.

### Username constraints

- Enforce uniqueness at database level.
- Normalise usernames consistently (for example, lowercase).
- Validate allowed characters and length.
- Do not use a participant-supplied username as an authorization mechanism.

---

## 5. Data model

The following is a recommended relational schema. Names can be adjusted to fit the implementation, but the relationships and integrity constraints must be preserved.

### `profiles`

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key; references `auth.users.id` |
| `first_name` | text | Required |
| `username` | text | Unique, normalised |
| `selected_track_id` | uuid | References `tracks.id` |
| `skill_level` | text | Validated value |
| `daily_time_commitment` | text | User-selected value |
| `avatar_path` | text | Storage object path; nullable |
| `created_at` | timestamptz | Default now |
| `updated_at` | timestamptz | Updated on change |

### `tracks`

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `slug` | text | Unique |
| `name` | text | Display name |
| `description` | text | Track description |
| `is_active` | boolean | Whether selectable |

Seed the three tracks:
- `ai-website-creation`
- `ai-product-photography`
- `ai-video-creation`

### `challenge_days`

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `day_number` | integer | Unique, 1–30 |
| `scheduled_date` | date | Unique |
| `title` | text | Day title |
| `overview` | text | Day summary |
| `is_published` | boolean | Controls visibility |
| `created_at` | timestamptz | Default now |

Configure the challenge dates as December 2–31, 2026. Avoid scattering these dates through front-end code.

### `tasks`

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `challenge_day_id` | uuid | References `challenge_days.id` |
| `track_id` | uuid | References `tracks.id`; nullable only if task is common to all tracks |
| `title` | text | Required |
| `instructions` | text | Required |
| `category` | text | Learning, portfolio, outbound, practice, execution, recording |
| `estimated_minutes` | integer | Optional |
| `resource_url` | text | Optional validated URL |
| `points_value` | integer | Default 5; enforce allowed value |
| `requires_screenshot` | boolean | Default true |
| `sort_order` | integer | Stable task order |
| `is_published` | boolean | Publication control |

A task may be common to all tracks or associated with one track. The application must query the common tasks plus tasks for the participant's selected track.

### `task_submissions`

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `task_id` | uuid | References `tasks.id` |
| `user_id` | uuid | References `profiles.id` |
| `evidence_path` | text | Private Storage object path |
| `status` | text | `pending`, `approved`, `rejected` |
| `submitted_at` | timestamptz | Default now |
| `reviewed_at` | timestamptz | Nullable |
| `reviewed_by` | uuid | Admin user ID; nullable |
| `review_note` | text | Nullable |

Recommended constraint: unique `(task_id, user_id)` if the product allows only one active submission per task. If resubmission after rejection is required, retain submission history in a separate design or use versioned submissions while ensuring only one approved completion per task.

### `point_ledger`

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `user_id` | uuid | References `profiles.id` |
| `task_id` | uuid | References `tasks.id` |
| `submission_id` | uuid | References `task_submissions.id` |
| `points` | integer | Normally 5 |
| `created_at` | timestamptz | Default now |

Enforce uniqueness on the task award identity so a task cannot award points more than once to the same participant. The ledger should be append-only for normal participants.

### `notification_preferences`

| Column | Type | Notes |
|---|---|---|
| `user_id` | uuid | Primary key / profile reference |
| `push_enabled` | boolean | User preference |
| `timezone` | text | IANA timezone |
| `created_at` | timestamptz | Default now |
| `updated_at` | timestamptz | Updated on change |

If web push is implemented, add a separate table for push subscriptions. Store endpoint and cryptographic subscription keys securely and support subscription rotation/deletion.

### `user_roles`

Use a trusted role mapping for administrator access. Do not allow users to set their own role through profile updates.

---

## 6. Challenge date and access logic

The challenge has 30 days:
- Day 1: December 2, 2026.
- Day 30: December 31, 2026.

The roadmap can show future days as previews, but preview mode is read-only.

### Required behaviour

- Determine the active day using the configured challenge schedule and an agreed timezone policy.
- A participant may inspect a future day's roadmap/task information if preview is enabled.
- A future day must not accept a valid completion submission before its scheduled date.
- The server/database must validate the scheduled date; do not rely only on disabled front-end buttons.
- A past day should remain viewable so participants can inspect their history.
- The founder must confirm the canonical challenge timezone. Use a configurable timezone rather than assuming every participant is in the same timezone.

### Day state

The UI should be able to represent:
- `upcoming`
- `preview`
- `active`
- `completed`
- `past_incomplete`

The exact status should be derived from the schedule and confirmed task records, not trusted from client input.

---

## 7. Task retrieval and display

For an authenticated participant:
1. Read their selected track.
2. Retrieve published challenge days.
3. Retrieve tasks for the selected track and tasks marked common.
4. Group tasks by challenge day and sort by `sort_order`.
5. Retrieve that participant's submissions and point totals.
6. Render task status accurately.

Target daily task count: approximately 7–10 tasks. This is a content requirement, not a hard database constraint; some days may vary.

Do not show tasks for a different participant track unless they are common tasks or the participant has permission to preview them for a clearly explained reason.

---

## 8. Evidence upload workflow

### Storage

Create a private Supabase Storage bucket, for example:

`task-evidence`

Store files under a user-scoped path such as:

`{user_id}/{task_id}/{submission_id}/{filename}`

Use a separate bucket or clearly separated path for profile pictures.

### Upload sequence

1. Authenticated user requests a submission for an eligible task.
2. Server/database verifies that the task is active for the current date and belongs to the user's track or is common.
3. Validate file extension, MIME type, and file size.
4. Upload the image to the private evidence bucket.
5. Create/update the submission record with the storage path and `pending` status.
6. Display the pending status to the participant.
7. Apply the configured confirmation method:
   - Admin review: an administrator approves/rejects.
   - Automatic acceptance: a trusted backend operation accepts the upload, without claiming visual verification.
8. On approval, award points using a trusted database transaction/function.

### Failure handling

- If upload fails, do not create a completed task.
- If database save fails after upload, clean up the orphaned object where possible or run a cleanup process.
- Prevent a participant from submitting evidence against another user's ID.
- Prevent client-side requests from setting `status = approved` or writing directly to the points ledger.
- Use signed URLs with short expiry when an authorised user needs to view private evidence.

### File validation

Define a maximum file size and accepted image MIME types before launch. Reject unsupported formats and provide clear error messages. Do not trust the file extension alone.

---

## 9. Trusted completion and points logic

The client must never decide that a task is approved or award points.

### Approval transaction

When a submission is approved:
1. Confirm the actor is an authorised administrator, or the configured trusted automatic-acceptance process.
2. Confirm the submission exists and is eligible.
3. Confirm the task is not already completed by this participant.
4. Change the submission status to `approved`.
5. Insert one point-ledger record using the task's configured point value (5 by default).
6. Commit the status update and point insertion atomically.

If the point-ledger uniqueness constraint indicates the task was already awarded, do not add another award.

### Score calculation

Participant total score = sum of their point-ledger entries.

Daily score = sum of point-ledger entries associated with tasks scheduled for that day.

Use database queries/views or a secure RPC for totals. Do not accept a score value sent by the browser.

---

## 10. Leaderboard

### Data shown

- Participant display name or username.
- Profile picture, if the participant has one.
- Total confirmed points.
- Completed task count.
- Current rank.

Do not expose:
- Email address.
- Private evidence file paths or URLs.
- Authentication identifiers.
- Private onboarding details.

### Ranking

Sort by total confirmed points descending. The final tie-break rule is not specified in the founder's notes and must be confirmed. Until then, use a stable secondary sort such as earliest timestamp at which the score was reached, and document that as a provisional implementation choice.

The leaderboard must read from confirmed point data only.

---

## 11. Streaks and animations

The interface should show streak information and use polished animation for milestones.

However, the streak rule is not fully specified. Keep streak calculation isolated in a dedicated function/view so the rule can be changed without rewriting task logic.

Possible configurable rule: a day counts toward a streak when the participant has at least one approved task on that scheduled day. This is a proposed default only and must be confirmed by the founder.

Animations:
- Use CSS or a suitable animation library for smooth transitions.
- Use 3D/depth effects selectively for streak and points feedback.
- Respect reduced-motion preferences.
- Ensure animation does not block interaction or delay task submission.

---

## 12. Resources

Resources may be attached to a task or listed in a central Resources section.

Suggested fields if a `resources` table is required:
- `id`
- `title`
- `description`
- `track_id` (nullable for common resources)
- `topic`
- `url`
- `resource_type`
- `is_published`
- `sort_order`

The supplied plan specifically calls for YouTube search links for different topics. Store the actual URL as content data; do not construct unsafe or malformed URLs from untrusted task text.

---

## 13. Profile picture and participation card

### Profile picture

- Upload to a profile-image storage bucket.
- Validate file type and size.
- Save only the storage object path in the profile.
- Use a public URL only if the founder intentionally chooses public profile images; otherwise use authorised/signed access.

### Participation card

Render a shareable card with:
- Black gradient background.
- Participant profile picture.
- Text in the style of “I'm [first name] and I'm participating in Project Taki with Priest.”
- A small join call to action.

The card must use the participant's public profile fields only. Generate the image on the client or server using a reliable image-rendering method. The implementation should support download and/or native share, depending on browser support.

Do not expose private profile fields in a public share URL. If a public card route is used, use a non-guessable public identifier and only return explicitly public fields.

---

## 14. Notifications

The requirement is 2–3 daily reminders, including when the app is closed.

### Technical implication

In-app notifications do not satisfy closed-app delivery. Browser push requires:
- Service worker.
- Push subscription flow.
- Explicit notification permission.
- Push subscription storage.
- A server-side scheduled sender or supported push service.
- User timezone and notification preferences.
- Unsubscribe and invalid-subscription handling.

### Scheduling

The exact send times are not supplied. Keep reminder times configurable. Do not hardcode times until the founder confirms them.

The UI must:
- Explain why notification permission is requested.
- Allow users to opt in/out.
- Show the current notification preference.
- Avoid repeated permission prompts after denial.
- Handle unsupported browsers gracefully.

If push infrastructure is not ready for MVP, provide in-app reminders and clearly mark browser push as a pending capability. Do not claim that reminders will arrive while the app is closed until push is working end-to-end.

---

## 15. UI routes and component structure

Suggested routes:

```text
/
 /auth
 /onboarding
 /dashboard
 /roadmap
 /roadmap/:dayNumber
 /tasks/:taskId
 /resources
 /leaderboard
 /profile
 /settings
 /admin/submissions       (admin only, if review is enabled)
```

Suggested reusable components:
- `AppShell`
- `Navigation`
- `DashboardSummary`
- `DayCard`
- `TaskCard`
- `TaskStatusBadge`
- `EvidenceUploader`
- `SubmissionStatus`
- `PointsDisplay`
- `StreakDisplay`
- `LeaderboardTable`
- `ResourceCard`
- `ProfileEditor`
- `ParticipationCard`
- `NotificationSettings`
- `AdminSubmissionReview`

Keep data fetching and business logic separate from presentational components.

---

## 16. Design-system implementation

### Tokens

- Background: charcoal/near-black.
- Main text: white.
- Gamification: purple.
- Accent: blue/neon blue.
- Typography: Bricolage Grotesque.
- Cards: rounded, curved surfaces.
- Navigation dropdown/board: restrained Apple-UI-inspired glassmorphism.
- Motion: smooth, purposeful, performance-conscious.

Create central CSS variables/design tokens rather than repeating colour values throughout the application.

### Responsive requirements

- Mobile-first layout.
- No horizontal overflow at common phone widths.
- Large, accessible upload and navigation touch targets.
- Leaderboard remains readable on narrow screens.
- Forms are keyboard accessible.
- Colour contrast must remain sufficient in dark mode.

---

## 17. Security and Supabase Row Level Security

Enable RLS on all tables containing user or challenge data.

### Policy intent

- `profiles`: a participant can read public profile fields as required and update only their own editable fields.
- `task_submissions`: a participant can read and create their own submissions; they cannot approve them or edit review fields.
- `point_ledger`: participants can read permitted leaderboard totals but cannot insert/update/delete ledger rows.
- `tasks` and `challenge_days`: authenticated participants can read published content; only admins can manage content.
- `notification_preferences`: a participant can read/update only their own preferences.
- `user_roles`: users cannot grant themselves roles.

Use a database function or trusted server-side action for approval and point awarding. Validate administrator role inside that function.

### Secrets

- Public Supabase URL and anon key may be used in the browser when protected by correct RLS.
- Supabase service-role key must remain server-side and must never be included in client bundles.
- Store Vercel environment variables securely.
- Do not commit `.env` files or secrets to GitHub.

---

## 18. Deployment and environments

### Environments

Maintain separate development and production configuration. If a staging environment is available, use it to test schema changes and challenge content before production.

### GitHub

- Commit application source and database migrations.
- Use clear commit messages.
- Do not commit secrets, participant evidence, or local build artefacts.
- Keep the README updated with setup and deployment instructions.

### Vercel

- Connect the GitHub repository.
- Configure required environment variables.
- Verify build and runtime settings.
- Configure production domain.
- Test authentication redirect URLs and callback routes.
- Confirm storage and database access from the deployed domain.

### Database migrations

All schema changes must be represented by version-controlled migrations. Avoid making undocumented production-only schema changes through the dashboard.

---

## 19. Error handling and observability

Provide user-friendly states for:
- Authentication failure.
- Incomplete onboarding.
- Upload failure.
- Unsupported file type/size.
- Submission pending review.
- Submission rejected.
- Network interruption.
- Locked future task.
- Missing resource.
- Notification permission denied/unsupported.

Log operational errors without logging secrets, private evidence contents, or unnecessary personal data.

---

## 20. Testing requirements

### Authentication and onboarding

- New user can sign in and create a profile.
- Existing user returns to the correct application state.
- Duplicate usernames are rejected.
- A user cannot edit another user's profile.

### Roadmap and task access

- All 30 dates are configured correctly.
- Day 1 is December 2, 2026, and Day 30 is December 31, 2026.
- Future previews are read-only.
- Server/database rejects early submissions.
- Participant sees common tasks and their selected-track tasks only.

### Evidence

- Valid screenshot uploads successfully.
- Invalid MIME type and oversized file are rejected.
- Evidence is private.
- A participant cannot read another participant's evidence.
- Failed upload does not mark a task complete.
- Rejected submission does not award points.
- Approved submission awards 5 points once.
- Repeated approval does not award duplicate points.

### Leaderboard

- Scores reflect confirmed ledger entries.
- Private information is not exposed.
- Ranking updates after a confirmed award.

### Notifications

- Permission-denied and unsupported states are handled.
- Opt-out stops future push sends.
- Closed-app delivery is tested on supported browsers before being declared complete.

### UI

- Mobile layout is usable without horizontal scrolling.
- Core flows work by keyboard and touch.
- Reduced-motion preference is respected.
- Upload and submission states are clear.

---

## 21. Implementation sequence

### Phase 1 — Foundation
- Inspect existing project and repository.
- Establish front-end framework and app structure.
- Set up Supabase project and environment variables.
- Create database migrations and RLS policies.
- Implement authentication and onboarding.

### Phase 2 — Core challenge
- Seed tracks and challenge dates.
- Implement roadmap and date-aware day states.
- Implement track-aware task retrieval.
- Build dashboard and task detail views.

### Phase 3 — Evidence and scoring
- Create private evidence storage.
- Implement upload and submission records.
- Implement configured approval flow.
- Implement trusted point awarding and duplicate protection.
- Display progress and scores.

### Phase 4 — Community features
- Implement leaderboard.
- Implement profile picture and participation card.
- Implement Resources section.
- Add streak calculation after the rule is confirmed.

### Phase 5 — Notifications and polish
- Implement web push if the infrastructure and schedule are approved.
- Add animations and responsive refinements.
- Test accessibility and performance.

### Phase 6 — Release
- Deploy through GitHub to Vercel.
- Verify production authentication, database, storage, and RLS.
- Run end-to-end acceptance tests.
- Load the approved 30-day task content for all tracks.

---

## 22. Technical acceptance criteria

The technical release is complete only when:

1. The app uses real Supabase authentication and persisted profiles.
2. Track selection is persisted and drives task filtering.
3. The challenge schedule is database/configuration-driven.
4. The server/database enforces day eligibility.
5. Evidence uploads go to private storage.
6. Submission records are linked to the authenticated participant and task.
7. Participants cannot self-approve or directly alter points.
8. Trusted approval logic awards 5 points once per task.
9. Leaderboard totals are derived from trusted point records.
10. RLS prevents cross-user access to private profile and evidence data.
11. Resources and profile-card sharing work.
12. Mobile layouts and critical states are tested.
13. Production deployment is connected to GitHub and Vercel.
14. No secrets are exposed in client code or source control.
15. Any feature not yet implemented—especially closed-app push notifications—is clearly identified as pending rather than represented as complete.

---

## 23. Decisions required before final implementation

The engineering implementation can proceed with flexible defaults, but the following require founder confirmation:

- Google sign-in only, or additional authentication methods?
- Automatic evidence acceptance or administrator review?
- Can rejected evidence be resubmitted, and should submission history be retained?
- Exact daily streak rule.
- Canonical challenge timezone.
- Exact leaderboard tie-break rule.
- Exact skill-level choices.
- Whether users can change tracks after onboarding.
- Exact notification times and push provider/sending mechanism.
- Final approved task content for all 30 days and all three tracks.
- Whether the participation card supports download, native share, or both.

---

## 24. Master engineering instruction

Build Project Taki as a secure, production-minded, mobile-first web application using the intended Antigravity + JavaScript + Supabase + GitHub + Vercel workflow.

Use the Product PRD as the source of truth for user experience and feature intent. Use this Technical PRD as the source of truth for architecture and implementation constraints.

Inspect the existing repository before changing it. Implement the real database, authentication, storage, permissions, task workflow, evidence submission, points, and leaderboard. Do not substitute mock functionality for working features. Do not expose secrets. Do not invent unresolved product decisions; make them configurable and request confirmation where necessary.

Prioritise a complete, secure participant journey over decorative polish. Add the visual design, glassmorphism, smooth transitions, and selective 3D gamification without compromising performance, accessibility, or task completion.
