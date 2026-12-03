# Senior gap audit: Project Taki (Design and UX)

2026-12-03 · MVP / local dev stage (dev demo mode active) · **Scope:** Design and UX only (Engineering areas were not audited in this pass) · **Inspected:** All UI primitives (`src/components/ui/*`), layout/navigation (`src/components/layout/*`), all 14 feature components (`src/components/features/*`), all 11 pages (`src/pages/*`), tokens (`src/styles/globals.css`, `tailwind.config.ts`), plus captured live screenshot [`dashboard-loading.png`](./senior-gap-audit/dashboard-loading.png) from `http://localhost:5174/dashboard`.

> This is a gap-finding self-check, not an assurance audit. Closing these gaps brings
> the app close to what a senior designer would build; it doesn't certify
> that it is accessible, production-ready or well designed.

## Verdict
From a senior product designer's desk, Project Taki already has a coherent dark-mode direction, a single clean typeface (`Bricolage Grotesque`), and a logical 5-destination information architecture. However, the UI still reads as AI-assembled in key places: nested bordered boxes inside the hero card (`box soup`), a centered spinner sitting in empty space while `0/0` progress flashes above it, missing shared form primitives (`<input>`/`<select>` styled inline in 5 places), and accessibility gaps in the modal and profile form. Tightening the token scale, replacing spinners with skeletons + retry actions, and unifying form/button primitives will make the product feel intentionally art-directed.

**Engineering: Not assessed (Design-only audit requested) · Design: 6/10**

| Design and UX area | Score | One-line reason |
|---|---|---|
| 1. Hierarchy and layout | 5 | Hero card nests 4 bordered boxes; 3-column stat grid uses `items-center` and wraps unevenly. |
| 2. Typography | 6 | Clean single font and `tabular-nums`, but 10 font sizes including 6 arbitrary `text-[10px/11px]` overrides and heavy bold bias. |
| 3. Colour, contrast and theming | 6 | Mostly high contrast, but `--text-muted` (`#788096`) on `--bg-elevated` (`#1e1e2a`) drops to 4.18:1 (below WCAG AA 4.5:1) and 6 raw hex values sit outside tokens. |
| 4. Component consistency | 5 | Good `Button`/`Card`/`Badge` base, but 10 raw `<input>`s, 1 raw `<select>`, 11 raw `<button>`s, and 6 distinct corner radii bypass the UI kit. |
| 5. Navigation and information architecture | 7 | Clear 5-tab IA with active states, though mobile tucks `Settings` into a dropdown with a different label (`Settings & Notifications`). |
| 6. Core flows and feedback | 6 | Screenshot flow validates well, but admin `Reject` has no confirmation and approved `TaskCard` hides uploaded proof behind a secondary route. |
| 7. Forms and input | 6 | Visible labels exist, but validation runs only on submit via transient toasts with no inline field errors or `autoComplete`. |
| 8. States: loading, empty, error, success | 4 | Full-page centered `<Spinner />` voids, `0/0` flash on load, and error cards have zero retry actions. |
| 9. Accessibility | 5 | Reduced-motion is respected, but `Modal` lacks focus trap/restoration and `ProfileEditor` strips focus outlines (`focus:outline-none`). |
| 10. Responsive and mobile | 6 | Mobile bottom nav has 44px touch targets, but the `Today's Execution Checklist` header row doesn't stack cleanly (`dashboard-loading.png`) and multi-route 390px sweep was blocked by quota. |
| 11. Copy and microcopy | 6 | Clear domain copy overall, tempered by sparkle/motivational AI cliché (`Ready to execute`) and mismatched button/nav labels. |

---

## Fix first

1. **[Design] Eliminate hero "box soup" and misaligned stat tiles in `DashboardSummary`**
   - **What's wrong:** `DashboardSummary.tsx:32-87` places four separate bordered `rounded-2xl` boxes inside a bordered `glass` card, and sets `items-center` on the 3-column stat grid (`DashboardSummary.tsx:64`). Because `"CONFIRMED POINTS"` wraps onto two lines while `"DAILY STREAK"` and `"DAILY PROGRESS"` stay on one line, the three tiles render at three visibly different heights.
   - **Why a senior would care:** Nested borders compete for attention instead of letting typography and spacing establish hierarchy, and uneven tile heights make the main landing screen look misaligned immediately on load.
   - **Evidence:** [`dashboard-loading.png`](./senior-gap-audit/dashboard-loading.png); `src/components/features/DashboardSummary.tsx:55-86`.
   - **Fix:** Remove inner card borders on the 3 metrics (use subtle dividers or a flat tonal band), use `items-stretch` on the grid, and keep stat labels short enough (`Points`, `Streak`, `Today`) to stay single-line.
   - **Effort:** S

2. **[Design] Replace empty-void spinners and `0/0` loading flash with layout-matched skeletons**
   - **What's wrong:** Five pages (`DashboardPage.tsx:59-62`, `RoadmapPage.tsx:94-98`, `ResourcesPage.tsx:86-90`, `LeaderboardPage.tsx:37-41`, `AdminSubmissionReview.tsx:82-86`) show a lone centered `<Spinner size="lg" />` in empty space. While loading, `DashboardSummary` also displays `Daily Progress 0/0` and omits the day badge/overview until `useTasks` finishes, causing a layout jump.
   - **Why a senior would care:** Showing `0/0` before data arrives misleads users into thinking no tasks exist, and spinners in blank space increase perceived wait time.
   - **Evidence:** [`dashboard-loading.png`](./senior-gap-audit/dashboard-loading.png); `src/pages/DashboardPage.tsx:29-62`.
   - **Fix:** Add a shared `Skeleton` primitive matching `DashboardSummary` and `TaskCard` dimensions, and hide/skeletonize `0/0` and the day header while `loading` is true.
   - **Effort:** S

3. **[Design] Add retry actions to all error states**
   - **What's wrong:** Every page error state (`DashboardPage.tsx:63-64`, `RoadmapPage.tsx:98-99`, `RoadmapDayPage.tsx:37-38`, `TaskDetailPage.tsx:151-152`, `LeaderboardPage.tsx:41-42`, `ProtectedRoute.tsx:51-60`) renders a static red error card with no button to retry the failed fetch.
   - **Why a senior would care:** A single transient mobile network blip traps the user on a dead-end screen unless they manually reload the entire browser tab.
   - **Evidence:** `src/pages/DashboardPage.tsx:63-64` (`<Card className="border-status-danger/40 text-sm text-red-300">{error}</Card>`).
   - **Fix:** Build a small reusable `<ErrorState message={error} onRetry={refresh} />` component and wire the existing `refreshTasks`, `refreshDays`, `refreshLeaderboard`, and `refreshProfile` callbacks to it.
   - **Effort:** S

4. **[Design] Fix `Modal` focus trapping/restoration and `ProfileEditor` focus outlines**
   - **What's wrong:** `Modal.tsx:11-49` binds `Escape` but never moves focus inside the modal, allows `Tab` to escape behind the backdrop, and does not restore focus when closed. Meanwhile `ProfileEditor.tsx:147,158` uses `focus:outline-none`, overriding the global `*:focus-visible` ring (`src/styles/globals.css:43-46`).
   - **Why a senior would care:** Keyboard and screen-reader users lose their place when opening or closing the evidence preview modal, and cannot clearly see keyboard focus on profile form fields.
   - **Evidence:** `src/components/ui/Modal.tsx:11-49`; `src/components/features/ProfileEditor.tsx:147,158`.
   - **Fix:** Trap focus inside `Modal` (or adopt a lightweight accessible dialog primitive), restore `document.activeElement` on close, and remove `focus:outline-none` in `ProfileEditor.tsx`.
   - **Effort:** S

5. **[Design] Extract shared `Input` and `Select` components with inline validation**
   - **What's wrong:** 10 raw `<input>` elements and 1 raw `<select>` are styled manually across 5 files (`AuthPage.tsx`, `OnboardingPage.tsx`, `ProfileEditor.tsx`, `NotificationSettings.tsx`, `AdminSubmissionReview.tsx`), and validation errors only appear as transient toasts after submission (`OnboardingPage.tsx:24-35`, `ProfileEditor.tsx:69-74`).
   - **Why a senior would care:** Hand-rolled form fields drift in height, border, and focus ring styling, and toast-only validation forces users to hunt for which field failed.
   - **Evidence:** Code scan: 11 raw `<input>`/`<select>` occurrences outside `src/components/ui/`.
   - **Fix:** Create `src/components/ui/Input.tsx` and `src/components/ui/Select.tsx` with built-in label, `error` message slot, `autoComplete`, and shared focus styling.
   - **Effort:** M

---

## Design and UX findings

### 1. Hierarchy and layout
- **Severity:** High · **Tell:** Yes · **Effort:** S
  - **Finding:** Hero summary uses 3 levels of nested bordered rounded boxes (`glass` card → 4 `rounded-2xl` stat containers → bordered icon squares) and misaligns the 3-column grid via `items-center` (`src/components/features/DashboardSummary.tsx:32-87`).
  - **Evidence:** [`dashboard-loading.png`](./senior-gap-audit/dashboard-loading.png) shows `CONFIRMED POINTS` taller than `DAILY STREAK`, which is taller than `DAILY PROGRESS`.
  - **Fix:** Flatten the metrics into one unified horizontal strip inside `DashboardSummary` with `items-stretch` and `divide-y sm:divide-y-0 sm:divide-x divide-border-subtle`.

- **Severity:** Medium · **Tell:** Yes · **Effort:** S
  - **Finding:** Non-interactive `"Join Project Taki"` CTA pill inside `ParticipationCard` (`src/components/features/ParticipationCard.tsx:109-111`) sits directly above two real action buttons (`Download Card PNG` and `Share Card`), creating competing visual focal points.
  - **Evidence:** `src/components/features/ParticipationCard.tsx:109-126`.
  - **Fix:** Keep `"Join Project Taki"` visually framed inside the preview card as a muted watermark/badge rather than a bright gradient button lookalike, or add a small `"Card Preview"` caption above the export frame.

### 2. Typography
- **Severity:** Medium · **Tell:** Yes · **Effort:** S
  - **Finding:** 10 distinct font sizes appear across 52 source files, including 6 arbitrary pixel sizes (`text-[10px]`, `text-[11px]`) outside Tailwind's type scale.
  - **Evidence:** Code scan measured: `text-[10px]` (1), `text-[11px]` (8), `text-xs` (62), `text-sm` (53), `text-base` (5), `text-lg` (8), `text-xl` (3), `text-2xl` (16), `text-3xl` (8), `text-4xl` (1). Arbitrary instances: `Navigation.tsx:41,134,189`, `DashboardSummary.tsx:58`, `EvidenceUploader.tsx:138`, `LeaderboardTable.tsx:76`, `ParticipationCard.tsx:94`, `AuthPage.tsx:91`, `OnboardingPage.tsx:214`.
  - **Fix:** Replace `text-[10px]` and `text-[11px]` with `text-xs` (12px), keeping a clean 6-step scale (`xs`, `sm`, `base`, `lg`, `2xl`, `3xl`).

- **Severity:** Low · **Tell:** No · **Effort:** S
  - **Finding:** Overuse of heavy weights (`font-bold`: 22, `font-extrabold`: 20, `font-semibold`: 40 vs `font-medium`: 9, `font-normal`: 0) reduces contrast between page titles (`h1`) and card titles (`h3`).
  - **Evidence:** Code scan across `src/`.
  - **Fix:** Reserve `font-bold` / `font-extrabold` for `h1`/`h2` and numeric totals; use `font-medium` or `font-semibold` for subheadings and labels.

### 3. Colour, contrast and theming
- **Severity:** Medium · **Tell:** No · **Effort:** S
  - **Finding:** `--text-muted` (`#788096`) fails WCAG AA 4.5:1 on `--bg-elevated` (`#1e1e2a`) at **4.18:1**, and barely clears on `--bg-card` (`#16161f`) at **4.56:1**.
  - **Evidence:** Calculated contrast ratios from `src/styles/globals.css:7-15`.
  - **Fix:** Lighten `--text-muted` from `#788096` to `#8f97ad` (~5.6:1 on `#1e1e2a` and ~6.1:1 on `#16161f`).

- **Severity:** Low · **Tell:** Yes · **Effort:** S
  - **Finding:** 6 raw hex literals sit outside `src/styles/globals.css` (`src/App.tsx:126-127` in `Toaster` options; `src/components/features/ParticipationCard.tsx:23,80`).
  - **Evidence:** Code scan of `src/`.
  - **Fix:** Reference `var(--bg-card)` / `var(--text-primary)` in `App.tsx` and define the share-card gradient as a named utility/token in `globals.css`.

### 4. Component consistency
- **Severity:** High · **Tell:** Yes · **Effort:** M
  - **Finding:** No shared `Input` or `Select` component exists in `src/components/ui/`, and 11 raw `<button>` elements duplicate pill/card-select styling outside `Button.tsx`.
  - **Evidence:** 10 raw `<input>` + 1 `<select>` across `AuthPage.tsx`, `OnboardingPage.tsx`, `ProfileEditor.tsx`, `NotificationSettings.tsx`, `AdminSubmissionReview.tsx`; 11 raw `<button>`s in `RoadmapPage.tsx:102`, `ResourcesPage.tsx:68,79`, `OnboardingPage.tsx:127,180,203`, `TaskCard.tsx:31`, `Navigation.tsx:103,125,164`, `AuthPage.tsx:137`.
  - **Fix:** Extract `Input`, `Select`, and `SegmentedControl`/`FilterPill` primitives into `src/components/ui/`.

- **Severity:** Medium · **Tell:** Yes · **Effort:** S
  - **Finding:** 6 distinct corner radii (`rounded-xl`: 42, `rounded-2xl`: 14, `rounded-pill`: 10, `rounded-full`: 7, `rounded-card`: 4, `rounded-3xl`: 1) are used interchangeably on cards, tiles, and controls.
  - **Evidence:** `DayCard.tsx:32` uses `rounded-card` (20px), `OnboardingPage.tsx:131` uses `rounded-2xl` (16px), `OnboardingPage.tsx:184` uses `rounded-xl` (12px), and `ParticipationCard.tsx:80` uses `rounded-3xl` (24px).
  - **Fix:** Standardize on 3 radii: `rounded-card` (cards/dialogs), `rounded-xl` (inputs/buttons/nested items), and `rounded-pill`/`rounded-full` (badges/avatars).

### 5. Navigation and information architecture
- **Severity:** Low · **Tell:** No · **Effort:** S
  - **Finding:** `Settings` uses inconsistent labels across desktop nav (`"Settings"` at `Navigation.tsx:74`), mobile dropdown (`"Settings & Notifications"` at `Navigation.tsx:152`), and page heading (`"Settings & Challenge Policy"` at `SettingsPage.tsx:15`).
  - **Evidence:** `src/components/layout/Navigation.tsx:74,152` vs `src/pages/SettingsPage.tsx:15`.
  - **Fix:** Align the nav label and page `h1` to `"Settings"`.

### 6. Core flows and feedback
- **Severity:** High · **Tell:** No · **Effort:** S
  - **Finding:** In `AdminSubmissionReview.tsx:150-157`, clicking `Reject` immediately rejects a participant's submission with no confirmation step and without requiring a rejection note.
  - **Evidence:** `src/components/features/AdminSubmissionReview.tsx:150-157`.
  - **Fix:** Require a brief rejection reason (or a confirm popover) before calling `review(item.id, 'rejected')`.

- **Severity:** Medium · **Tell:** No · **Effort:** S
  - **Finding:** Once a task screenshot is submitted/approved inside `TaskCard`, `EvidenceUploader` returns `null` (`EvidenceUploader.tsx:80-82`) without showing a thumbnail or link to view the uploaded screenshot inline—users must notice the small `"Open full task view"` link (`TaskCard.tsx:78-84`).
  - **Evidence:** `src/components/features/EvidenceUploader.tsx:80-82` and `src/components/features/TaskCard.tsx:78-94`.
  - **Fix:** When `task.submission` exists, show a compact `"View submitted screenshot"` action directly inside `SubmissionStatus` / `TaskCard`.

### 7. Forms and input
- **Severity:** Medium · **Tell:** No · **Effort:** M
  - **Finding:** `AuthPage.tsx`, `OnboardingPage.tsx`, and `ProfileEditor.tsx` validate only on submit and report errors via transient `toast.error` notifications instead of inline field-level messages.
  - **Evidence:** `src/pages/OnboardingPage.tsx:24-35`; `src/components/features/ProfileEditor.tsx:69-74`.
  - **Fix:** Display inline validation messages below invalid fields (`aria-describedby` + `aria-invalid`) and preserve/focus the offending field on error.

- **Severity:** Low · **Tell:** No · **Effort:** S
  - **Finding:** Form inputs lack `autoComplete` attributes (`email`, `current-password`/`new-password`, `given-name`, `username`).
  - **Evidence:** `src/pages/AuthPage.tsx:100-120`; `src/pages/OnboardingPage.tsx:82-104`; `src/components/features/ProfileEditor.tsx:141-162`.
  - **Fix:** Add appropriate `autoComplete` attributes to all auth and profile inputs.

### 8. States: loading, empty, error, success
- **Severity:** High · **Tell:** Yes · **Effort:** S
  - **Finding:** Centered `<Spinner size="lg" />` leaves large blank voids on `DashboardPage`, `RoadmapPage`, `ResourcesPage`, `LeaderboardPage`, and `AdminSubmissionReview`, and `DashboardSummary` flashes `0/0` Daily Progress while tasks load.
  - **Evidence:** [`dashboard-loading.png`](./senior-gap-audit/dashboard-loading.png); `src/pages/DashboardPage.tsx:29-62`.
  - **Fix:** Render skeleton placeholders matched to card dimensions and suppress `0/0` until `loading === false`.

- **Severity:** High · **Tell:** No · **Effort:** S
  - **Finding:** Error banners across 6 routes (`DashboardPage.tsx:64`, `RoadmapPage.tsx:99`, `RoadmapDayPage.tsx:38`, `TaskDetailPage.tsx:152`, `LeaderboardPage.tsx:42`, `ProtectedRoute.tsx:51-60`) have no retry action.
  - **Evidence:** Checked across `src/pages/*` and `src/components/layout/ProtectedRoute.tsx`.
  - **Fix:** Add a `<Retry>` action button to every error state.

- **Severity:** Medium · **Tell:** No · **Effort:** S
  - **Finding:** `ProfilePage.tsx:11` returns `null` if `profile` is missing instead of an empty/recovery state.
  - **Evidence:** `src/pages/ProfilePage.tsx:11`.
  - **Fix:** Render a friendly fallback message with a link to `/onboarding` or `/dashboard`.

### 9. Accessibility
- **Severity:** High · **Tell:** No · **Effort:** S
  - **Finding:** `Modal.tsx` does not trap focus or restore focus to the trigger when closed.
  - **Evidence:** `src/components/ui/Modal.tsx:11-49`.
  - **Fix:** Implement focus trapping inside the dialog container and restore focus to the previously active element on unmount/close.

- **Severity:** High · **Tell:** No · **Effort:** S
  - **Finding:** `ProfileEditor.tsx` removes focus outlines (`focus:outline-none`) on text inputs, leaving only a subtle 1px border colour shift.
  - **Evidence:** `src/components/features/ProfileEditor.tsx:147,158`.
  - **Fix:** Remove `focus:outline-none` so the global `*:focus-visible` ring (`src/styles/globals.css:43-46`) remains visible for keyboard users.

- **Severity:** Medium · **Tell:** No · **Effort:** S
  - **Finding:** `EvidenceUploader.tsx:86-107` implements its dropzone trigger as a `<div role="button" tabIndex={0}>` instead of a native `<button>` or `<label>` wrapping the file input.
  - **Evidence:** `src/components/features/EvidenceUploader.tsx:86-107`.
  - **Fix:** Replace `<div role="button">` with a native `<button type="button">` (keeping drag/drop handlers on the wrapper).

### 10. Responsive and mobile
- **Severity:** Medium · **Tell:** No · **Effort:** S
  - **Finding:** The `"Today's Execution Checklist"` header row in `DashboardPage.tsx:42-57` uses `flex items-center justify-between gap-4` without `flex-col sm:flex-row`, squeezing the explanatory text beside the `"Full 30-Day Roadmap ->"` link on narrow screens.
  - **Evidence:** [`dashboard-loading.png`](./senior-gap-audit/dashboard-loading.png); `src/pages/DashboardPage.tsx:42-57`.
  - **Fix:** Use `flex-col sm:flex-row sm:items-center sm:justify-between gap-3`.

### 11. Copy and microcopy
- **Severity:** Medium · **Tell:** Yes · **Effort:** S
  - **Finding:** `"Ready to execute, {firstName}"` (`DashboardSummary.tsx:46`) paired with `<Sparkles />` (`PointsDisplay.tsx:15`) and placeholder examples (`e.g. Tunde`, `e.g. tunde_ai` in `OnboardingPage.tsx:88,102`) lean toward generic template copy.
  - **Evidence:** `src/components/features/DashboardSummary.tsx:46`; `src/components/features/PointsDisplay.tsx:15`.
  - **Fix:** Use direct operational copy (e.g., `"Day {day_number} • {firstName}"` or `"Today's Plan, {firstName}"`) and swap `<Sparkles />` for a domain-relevant points/medal icon.

---

## What reads as AI-generated
- **Box soup + uneven grid wrapping:** 4 nested rounded bordered boxes inside `DashboardSummary` (`dashboard-loading.png`).
- **Generic glow & sparkle accents:** Decorative blur blobs (`AuthPage.tsx:52-53`, `ParticipationCard.tsx:82-83`) and `<Sparkles />` icon (`PointsDisplay.tsx:15`).
- **Inline `<input>`/`<select>` duplication + 6 corner radii + 10 font sizes:** UI primitives (`Button`, `Card`, `Badge`) exist in `src/components/ui/`, yet forms and filter pills re-wrote bespoke Tailwind classes inline across 5 pages.
- **Spinner-in-a-void loading & dead-end error cards:** Happy-path components paired with generic centered `<Spinner />` and non-recoverable error banners.

## Already at senior level
- **Respects `prefers-reduced-motion` consistently:** Enforced both in React via `<MotionConfig reducedMotion="user">` (`src/App.tsx:41`) and in CSS (`src/styles/globals.css:74-83`).
- **Single icon library and clean typography foundation:** Only `lucide-react` is installed (`package.json`), `Bricolage Grotesque` is properly loaded, and `tabular-nums` is applied to point/streak counters (`PointsDisplay.tsx:20`, `StreakDisplay.tsx:29`, `LeaderboardTable.tsx:74`).
- **Honest empty & policy states:** `NotificationSettings.tsx:94-101` transparently discloses that closed-app Web Push is pending VAPID/service-worker setup instead of faking active delivery, and `SubmissionStatus.tsx:15-19` clearly explains automatic vs admin verification.

## Not checked
- **Live desktop (1440×900) and phone (390×844) screenshots of `/roadmap`, `/roadmap/:dayNumber`, `/tasks/:taskId`, `/resources`, `/leaderboard`, `/profile`, `/settings`, `/auth`, `/onboarding`, and `/admin/submissions`:** The browser subagent failed with `RESOURCE_EXHAUSTED (code 429)` during the multi-viewport capture, so visual layout, horizontal overflow (`scrollWidth <= innerWidth`), and mobile dropdown behavior on those routes were reviewed from source code only (lower confidence than live screenshots).
- **Automated axe accessibility scan & keyboard-only walkthrough:** Not executed in a live browser due to the same browser quota limit.
- **Engineering dimensions:** Explicitly excluded because a Design & UX audit was requested.

## Re-audit when
Re-run the Design & UX audit after working through the **Fix first** items (especially flattening `DashboardSummary`, adding skeletons + retry actions, extracting `Input`/`Select`, and fixing `Modal`/focus outlines) and once browser tooling is available to verify all routes at `1440px` and `390px`.
