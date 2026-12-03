# PROJECT TAKI — Product Requirements Document (PRD)

**Document type:** Product PRD / Full build brief  
**Product:** Project Taki  
**Product format:** Web application  
**Challenge window:** December 2–31, 2026 (30 days)  
**Prepared from:** Project Taki planning notes supplied by the founder

---

## 1. Product overview

Project Taki is a 30-day AI skills-to-income execution and accountability web app. It is designed to help participants build a marketable AI service, create and optimise a portfolio, establish a professional online presence, practise client acquisition, and consistently execute practical daily tasks.

Project Taki is **not intended to be a passive video course**. Its central mechanism is a structured daily roadmap: participants receive track-specific tasks, complete the work, submit screenshot evidence, earn points, and see their progress alongside other participants.

The app should feel like a focused execution environment: clear, motivating, visually premium, and easy to use on mobile.

### Product objective

Promote **consistency, accountability and execution** by giving each participant a clear set of practical actions to complete every day.

### Primary success outcome

By the end of the challenge, participants should have made tangible progress in their selected AI service, created or improved a portfolio, practised outreach and marketing, and developed a repeatable execution habit.

Project Taki must not promise that every participant will earn a specific amount of money or secure a client. It provides structure and execution support, not guaranteed commercial results.

---

## 2. Target users

People who want to use AI skills to offer services to businesses and acquire clients. Participants may have different levels of experience, from beginner to more experienced users.

The onboarding flow must collect enough information to identify each participant's preferred track, current skill level, and available daily time.

### Participant onboarding information

Collect:
- First name.
- Username.
- Preferred AI track.
- Current AI skill level.
- Approximate time they are willing to dedicate daily. The intended commitment is around 1–2 hours.

The exact skill-level choices and any additional onboarding questions can be finalised during implementation. Do not invent mandatory personal information that is not needed for the experience.

---

## 3. The three learning and execution tracks

A participant selects one preferred track during onboarding. Their daily tasks and learning resources should be tailored to that track.

### Track A — AI Website Creation

Focus: using AI-assisted tools and workflows to create websites that can be presented to prospective clients.

Task themes may include:
- Learning the selected website-building workflow.
- Building and improving sample websites.
- Creating and optimising a portfolio.
- Identifying businesses that could benefit from a website.
- Preparing and sending targeted outreach.
- Following up with prospects.

### Track B — AI Product Photography

Focus: creating commercial product visuals with AI tools and preparing them as a service for businesses.

Task themes may include:
- Learning relevant AI product-visual workflows.
- Producing product-photo concepts and finished samples.
- Building and optimising a portfolio.
- Identifying product-based businesses and relevant niches.
- Preparing and sending targeted outreach.
- Following up with prospects.

### Track C — AI Video Creation

Focus: creating AI-powered video content and adverts that can be offered to businesses.

Task themes may include:
- Learning relevant AI video-generation workflows.
- Producing practical video samples.
- Building and optimising a portfolio.
- Identifying businesses that can use video content.
- Preparing and sending targeted outreach.
- Following up with prospects.

The track names and core focus above are fixed. Individual tools should be treated as replaceable resources, not permanent product dependencies.

---

## 4. Challenge structure and dates

- The challenge consists of 30 execution days.
- The intended task period is **December 2 to December 31, 2026**.
- The Day 1 roadmap may be previewed before the actual challenge begins.
- Previewing a future day must not allow a participant to submit completion evidence or receive points before that day's actual date.
- Tasks should be available according to the challenge schedule and the participant's local date.
- The app should clearly distinguish a preview from an active day.

Do not silently shift the challenge dates. If the founder changes the dates, update the challenge configuration rather than hardcoding dates throughout the application.

---

## 5. Daily task system

Each day should contain approximately **7–10 tasks**. The task mix should cover several types of action rather than being made up entirely of tutorials.

### Task categories

Daily tasks can include:
1. **Learning:** study a specific AI skill, workflow, client-acquisition concept, or marketing topic.
2. **Portfolio:** create, refine, organise, or publish work samples.
3. **Outbound:** identify and contact suitable prospective clients.
4. **Practice:** perform a practical exercise related to the chosen track.
5. **Execution:** publish, pitch, build, improve, or deliver a concrete piece of work.
6. **Recording:** document progress and submit proof of completed work.

The actual mix and number of tasks may vary by day. Tasks should be specific, measurable, and actionable. Avoid vague instructions such as “learn AI” or “work on your portfolio.”

### Task content fields

Each task should support:
- Task title.
- Clear task instructions.
- Track or tracks it applies to.
- Day number and scheduled date.
- Task category.
- Optional estimated duration.
- Optional resource link.
- Points available (default: 5 points per task).
- Whether screenshot evidence is required.
- Active/locked/preview status.

### Daily task experience

Participants should be able to:
- View the tasks for the current day.
- Read task instructions.
- Open any attached learning resource.
- Mark a task as ready for submission.
- Upload screenshot evidence.
- See whether the submission is pending or confirmed.
- See points earned after successful confirmation.
- Review completed and outstanding tasks.

A task must not be counted as complete merely because a participant taps a checkbox. Completion requires the evidence submission and successful confirmation process described below.

---

## 6. Task completion and evidence verification

### Required proof

A participant must upload a screenshot showing evidence that the task has been completed.

### Completion flow

1. Participant opens a task.
2. Participant completes the task outside or inside the app.
3. Participant uploads a screenshot as evidence.
4. The app uploads the screenshot to Supabase Storage.
5. The app records the submission and its status in the database.
6. The submission is confirmed according to the configured verification process.
7. Once confirmed, the task is marked complete and the participant receives its points.

### Important rules

- A task is confirmed as completed only after the screenshot has been uploaded and the completion record has been successfully saved/confirmed.
- Each completed task is worth **5 points**.
- A task must not award points more than once.
- Failed uploads must not award points.
- Participants should be able to see whether evidence is awaiting confirmation, accepted, or rejected.
- The product notes specify screenshot-based confirmation but do not fully define whether confirmation is automatic or administrator-reviewed. Build the data model to support review; the founder must choose the final verification policy before launch.
- If administrator review is used, provide a simple review queue and approve/reject actions with an optional reason.
- If automatic confirmation is used for the first release, clearly communicate that the screenshot is being used as the submission record; do not imply that image content has been independently verified by AI unless such a system is actually implemented.

---

## 7. Points, streaks and leaderboard

### Points

- Each successfully confirmed task awards 5 points.
- Points are awarded once per task per participant.
- The participant's total score should be calculated from confirmed task completions, not from unverified submissions.
- Display points earned for the day and total points.

### Leaderboard

Participants should be able to:
- See the progress of other participants.
- See their own current position.
- Compare points and task-completion progress.
- View a gamified leaderboard experience.

The leaderboard should use confirmed task points. Do not expose private evidence screenshots or sensitive account information on the leaderboard.

### Streaks and gamification

The product notes call for gamified 3D animations and a streak experience. Include:
- A visible daily streak indicator.
- A celebratory animation when a streak milestone is reached.
- Smooth, restrained 3D or depth effects for gamified elements.
- Clear visual feedback when points are earned.

The exact streak rule (for example, whether one confirmed task or all daily tasks are required) is a product decision that must be configurable or confirmed before launch. Do not invent a punitive streak-reset policy.

---

## 8. Learning resources

Provide a **Resources** section where participants can access relevant learning materials.

### Resource behaviour

- Resources should link to YouTube searches or selected YouTube videos for specific topics.
- Links should be relevant to the participant's track and the task they are working on.
- A resource can be attached directly to a task.
- Opening a resource should not cause the participant to lose their place in the app.

The initial notes describe hyperlinking to YouTube searches for different topics. A curated resource library can be added, but do not make the first release dependent on a complex video-hosting system.

---

## 9. General 30-day roadmap

The roadmap should progress from preparing a service and its public presence to actively finding and approaching clients.

The supplied planning notes establish these roadmap themes:

1. Portfolio creation and optimisation.
2. Social media account setup.
3. Posting previous work or newly created work.
4. Outbound marketing through targeted business research.
5. Sending cold DMs and following up.
6. Identifying businesses to target across different niches.
7. Learning relevant AI skills and client-acquisition/marketing topics, supported by specified YouTube searches.
8. Continued practice, execution, and progress recording.

### Roadmap design principles

- Start with portfolio creation and optimisation.
- Establish the participant's social media presence.
- Encourage publishing work so prospects can inspect it.
- Move into niche research and targeted outreach.
- Include follow-up actions, not only first-contact messages.
- Keep track-specific production tasks aligned with the selected AI service.
- Balance learning with execution and outreach.

The notes do not specify every task for all 30 days. The full day-by-day task library must be authored as a separate content deliverable. Do not fabricate a final approved 30-day curriculum and present it as if it were already supplied by the founder.

---

## 10. Participant profile and profile-card sharing

Each participant should have a profile area and a shareable Project Taki participation card.

### Profile information

The profile should support:
- First name.
- Username.
- Profile picture uploaded by the participant.
- Selected AI track.
- Relevant participation/progress information.

### Shareable card

The intended card design:
- Black gradient background.
- Participant's profile picture displayed beside or alongside the card content.
- A message in the style of: **“I'm [Name] and I'm participating in Project Taki with Priest.”**
- A small “Join” or “Join Project Taki” call to action.
- A visual design suitable for sharing on social media or messaging apps.

The card should be generated from the participant's profile information and should not expose private data. The exact share URL and whether the card is downloaded as an image or shared through the device's native share sheet can be decided during implementation.

---

## 11. Notifications

The product notes request daily notifications, including when the app is closed.

- Target: **2–3 notifications per day**.
- Notifications should inform participants about the day's tasks and encourage them to return to the app.
- Notifications should be relevant, concise, and not repetitive.
- Users should be able to control notification permission/preferences.
- The app must respect device/browser notification permission.
- Do not promise delivery when a participant has denied permission, disabled notifications, or when the platform does not support the requested delivery method.

Because this is a web app, reliable notifications while the app is closed require a supported web push implementation and service worker, plus user permission and push infrastructure. In-app reminders alone do not satisfy this requirement.

---

## 12. Navigation and information architecture

The app is a web application with a clear navigation structure.

### Main areas

- **Home / Dashboard:** today's progress, task summary, points, streak, and next action.
- **Roadmap:** day-by-day challenge schedule, including future-day previews where allowed.
- **Tasks:** daily task details and evidence submission.
- **Resources:** track-related learning links and YouTube searches.
- **Leaderboard:** participant rankings and progress.
- **Profile:** participant details, selected track, profile picture, and shareable card.
- **Settings:** account and notification preferences.

The navigation should include a home, roadmap, profile, and resources destination, as specifically noted in the founder's navigation sketch. Other destinations may be integrated into the main navigation or dashboard where that produces a simpler experience.

---

## 13. Visual design direction

### Overall feel

A premium, modern productivity dashboard with a dark interface, polished interactions, and restrained gamification. It should feel purposeful and energetic rather than childish or overly flashy.

### Colour direction

- Charcoal/black: primary background.
- White: primary text.
- Purple: gamified elements, points, leaderboard emphasis.
- Blue/neon blue: accents and selected interactive elements.

Use contrast carefully so that all text and controls remain readable.

### Typography

- **Bricolage Grotesque** for the main interface typography, as specified in the notes.
- Use a consistent type scale and clear hierarchy.

### UI treatments

- Glassmorphism for the navigation board/dropdown, inspired by the feel of Apple UI.
- Curved, rounded records/cards, optimised for a premium dashboard.
- Smooth animations and transitions.
- 3D animations for streaks and gamified feedback.
- Avoid excessive animation that slows down task completion or makes the interface difficult to use.

### Responsive behaviour

The application must work well on mobile first, while remaining usable on desktop and tablet. Touch targets, task cards, upload controls, and navigation must be designed for phone screens.

---

## 14. Technical direction captured in the product notes

The founder's notes mention the following intended implementation tools:

- **Antigravity** as the development environment/building tool.
- **Supabase** for authentication-related application data, participant records, task submissions, screenshots/storage, and leaderboard data.
- **JavaScript** where required.
- **GitHub** for source-code version control.
- **Vercel** for deployment.

These are the intended tools in the notes, not a mandate to use every possible feature of each platform. The technical PRD should define the architecture, schema, security rules, and deployment workflow.

---

## 15. Security, privacy and trust

- Participants must only be able to edit their own profile and submit their own task evidence.
- Participants must not be able to award themselves points or alter their score directly.
- Points must be calculated and awarded by trusted server-side logic or database procedures.
- Evidence files must not be publicly browsable by other participants.
- Leaderboard data should expose only the public profile fields required for ranking.
- Validate uploads for permitted file types and reasonable file sizes.
- Protect administrative review and content-management actions behind an administrator role.
- Apply Supabase Row Level Security (RLS) to all participant-owned records.
- Do not expose service-role secrets in browser code.

---

## 16. MVP scope

The first usable release should include:

1. Participant authentication and onboarding.
2. Track selection.
3. Profile creation and profile picture upload.
4. Dashboard with current day and progress.
5. 30-day roadmap with date-aware locking and preview behaviour.
6. Track-specific daily task display.
7. Screenshot evidence upload.
8. Submission status and confirmed completion.
9. 5-point task scoring with duplicate-award protection.
10. Leaderboard.
11. Resources section with YouTube links/searches.
12. Shareable participant card.
13. Responsive visual design and core animations.

### Later or dependent features

- Web push notifications when the app is closed.
- Advanced streak animations and milestone effects.
- Full administrator task/content management.
- Automated image-based proof verification, if explicitly approved and properly designed.

The MVP should not be blocked by optional AI verification or elaborate animation systems.

---

## 17. Acceptance criteria

The release is acceptable when:

- A new participant can sign in and complete onboarding.
- The participant's selected track is saved and used to show relevant tasks.
- The participant can view the roadmap and distinguish active days from previews.
- Future-day previews cannot accept early completion or award points.
- A participant can upload screenshot evidence for a task.
- The evidence file is stored securely and linked to the correct participant and task.
- A task is not marked confirmed without a successful evidence submission and confirmation.
- A confirmed task awards exactly 5 points once.
- Failed or duplicate submissions cannot create duplicate point awards.
- The dashboard reflects confirmed progress and points.
- The leaderboard ranks participants using confirmed points.
- Resources open the intended YouTube search/video.
- The participant can update their profile picture and view/share their participation card.
- The interface is usable on common mobile screen sizes.
- Private profile and evidence data are protected by access controls.
- Notifications are only described as active when the relevant permission and delivery infrastructure are in place.

---

## 18. Open product decisions

These items are not fully settled in the handwritten notes and must be confirmed rather than guessed:

1. Is screenshot completion automatically accepted, or does an administrator review it?
2. What exact rule defines a daily streak?
3. What exact skill-level options should onboarding display?
4. Can a participant change their selected track after onboarding?
5. What is the exact leaderboard ranking and tie-break rule?
6. What are the final 30 days of task content for each track?
7. Should the participation card download as an image, use native sharing, or both?
8. What notification times and scheduling rules should be used?
9. Who has administrator access, and what content-management controls are required?

---

## 19. Build instruction

Build Project Taki as a complete, responsive web application, not merely a static landing page or visual prototype.

Treat this document as the product source of truth. Preserve the three tracks, 30-day schedule, daily task system, screenshot evidence workflow, 5-point scoring, leaderboard, resources, profile-card sharing, notification requirement, and visual direction.

Where a decision is marked open, implement a flexible structure and surface the decision for confirmation. Do not invent founder-approved content or business rules. Prioritise a secure, working end-to-end participant journey over decorative features.



---

## 20. Detailed 30-Day Roadmap and Resources

This is the operational roadmap for participants. Each participant follows **one selected track** and receives approximately **7 focused tasks per day**. Tasks are designed to prioritise execution, practical learning and client acquisition within a limited daily work window.

### Roadmap rules

- **Challenge dates:** December 2–31, 2026 (30 days).
- **Daily workload:** approximately 7 actionable tasks, designed around a focused 1–2 hours where practical.
- **One selected track:** participants see the roadmap for AI Website Creation, AI Product Photography or AI Video Creation.
- **Learn, then apply:** learning is short and immediately connected to a deliverable. This is an execution challenge, not a passive course.
- **Client acquisition is built in:** participants research businesses, build a prospect list, send personalised messages, follow up and prepare proposals.
- **Proof:** screenshot evidence is submitted for task completion. The app awards 5 points only after confirmation.
- **Outreach:** use personalised messages and track contacts. No generic bulk messaging.
- **No income guarantee:** the roadmap creates consistent opportunities to practise and acquire clients; it does not guarantee sales or earnings.

### Phase plan

| Days | Focus | Required result |
|---|---|---|
| 1–5 | Foundation | Choose a niche, set up tools and social presence, research businesses and publish initial proof |
| 6–10 | Skill execution | Practise the core workflow, improve quality and speed, produce useful samples |
| 11–15 | Portfolio | Create 3 strong samples, a mini case study and a public/shareable portfolio |
| 16–20 | Business setup | Define offer, pricing, sales assets, prospect list and personalised pitches |
| 21–29 | Client acquisition and delivery | Consistent outreach, follow-up, proposals, prospect-specific concepts and delivery practice |
| 30 | Review and next pipeline | Review results, identify the strongest niche/message and prepare follow-ups |


### Daily task plan — AI Website Creation

#### Day 1 — Foundation: offer and direction
**Daily outcome:** Choose one business niche and define the service you want to sell.

1. Study one focused tutorial on offer-led landing-page structure, mobile-first layout and clear calls to action.
2. Learn the basics of a conversion-focused small-business website: clear offer, proof, contact and mobile layout.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Choose one niche and write down the type of business you want to serve.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 2 — Foundation: tool setup
**Daily outcome:** Set up your chosen tools and create a simple working folder for briefs, assets, exports and proof.

1. Study the selected builder's core workflow and practise writing a precise prompt for one page section.
2. Use Lovable, Base44, Claude or ChatGPT to build a one-page draft for a sample business. Test every section and link.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Find 5 businesses in that niche and note one specific improvement opportunity for each.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 3 — Foundation: market research
**Daily outcome:** Study 5 businesses in your chosen niche and note what their current visuals or website are missing.

1. Study how to assess a small-business website and identify gaps in clarity, trust and conversion.
2. Create a second page concept for a different niche; practise prompting for layout, copy and responsive behaviour.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Find 5 more businesses in the same niche; compare their needs and choose the strongest-fit segment.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 4 — Foundation: social presence
**Daily outcome:** Optimise your Instagram profile: clear service bio, profile image, contact route and portfolio direction.

1. Study Instagram profile optimisation for a service provider and apply the principles to your own profile.
2. Audit a sample website on mobile; fix navigation, spacing, readability, loading issues and broken links.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Optimise your Instagram service profile and add a clear contact route.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 5 — Foundation: first public proof
**Daily outcome:** Publish one useful post introducing your service or showing an early sample; identify 10 suitable prospects.

1. Study how to present a website sample clearly using screenshots, a live link and a short explanation.
2. Build a small demo site for a selected niche and capture clean screenshots or a short screen recording.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Publish one introductory/sample post and identify 10 suitable businesses to approach later.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 6 — Skill execution: core workflow
**Daily outcome:** Follow one focused tutorial and reproduce the workflow without copying the tutorial's final output.

1. Study one website-building workflow relevant to today's page or feature, then apply it immediately.
2. Rebuild one section from a reference site using your own structure and copy; note what makes it effective.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Identify 5 businesses whose online presence or content gives you a useful practice brief.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 7 — Skill execution: variations
**Daily outcome:** Create 2 variations of the same deliverable for different business types or audiences.

1. Study responsive layout and test one technique on your current build.
2. Add a clear CTA, contact method, trust signals and a useful service/product section to your demo.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Save 5 relevant prospects and note the service gap you could help solve.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 8 — Skill execution: quality control
**Daily outcome:** Improve yesterday's work; check consistency, realism, spelling, layout and export quality.

1. Study a focused lesson on website usability, forms, navigation or mobile QA.
2. Test the site on phone and desktop; fix layout overflow, buttons, forms and visual inconsistencies.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Research 5 more businesses and identify the decision-maker or best contact route.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 9 — Skill execution: speed
**Daily outcome:** Repeat the workflow from a blank start and record how long it takes.

1. Study prompt iteration for AI website builders and test one improved prompt.
2. Build the same hero section twice using different prompts; compare quality and keep the better result.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Write 3 personalised opening lines based on actual observations, not generic sales claims.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 10 — Skill execution: niche challenge
**Daily outcome:** Create one deliverable for a real business category and write a short explanation of the business problem it solves.

1. Study a relevant landing-page example in the niche you selected and identify its conversion structure.
2. Create a niche-specific landing page that solves one clear business problem ( enquiries, bookings or product discovery ).
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Select the 10 strongest prospects and organise them in a simple lead tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 11 — Portfolio: strongest sample
**Daily outcome:** Create your strongest portfolio-ready sample for your chosen niche.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Build a polished homepage for a realistic business brief, including hero, services/products, proof and contact.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Identify 5 businesses that match the audience for your first portfolio sample.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 12 — Portfolio: second sample
**Daily outcome:** Create a second sample with a different style, product or business use case.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Create a second website sample for a different business category with a distinct visual direction.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Match each of your best 3 samples to a business type that could use it.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 13 — Portfolio: third sample
**Daily outcome:** Create a third sample that demonstrates a different capability, not just a colour variation.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Build a third sample focused on a different conversion goal, such as bookings, enquiries or product sales.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Ask 2 people for feedback on whether your samples look useful and credible to a business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 14 — Portfolio: case study
**Daily outcome:** Turn one sample into a mini case study: brief, problem, approach, deliverable and intended business value.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Write a short case study explaining the business, website objective, page structure and key decisions.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Identify 5 businesses and write one specific idea for each using your portfolio work.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 15 — Portfolio: publish and review
**Daily outcome:** Publish or organise your best 3 samples; ask 2 people for specific feedback and make one improvement.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Publish your best 3 website samples in a simple portfolio page or organised shareable showcase.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Publish or share your best 3 samples and add 5 qualified prospects to your tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 16 — Business setup: offer
**Daily outcome:** Write one clear service offer with deliverables, turnaround time and the type of business it suits.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Define a website package: page count/scope, responsive setup, contact/CTA, delivery timeline and revision limit.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Write a one-sentence offer that names the customer, service and business benefit.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 17 — Business setup: pricing
**Daily outcome:** Set a starter price or package range; define what is included and what counts as extra work.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Research 5 local or online competitors' website offers; set a realistic starter price based on scope and effort.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Compare 5 relevant service offers and decide your starter package and price range.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 18 — Business setup: sales assets
**Daily outcome:** Prepare a short pitch, a simple proposal/brief template and a clear call to action.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Prepare a website discovery checklist and a short proposal template with deliverables, timeline and payment terms.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Prepare a short pitch and a simple proposal/brief template.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 19 — Business setup: prospect list
**Daily outcome:** Build a list of 15 qualified businesses in one niche; record their name, contact route and one specific opportunity.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Find 15 businesses with no website or an outdated/weak website; note one specific improvement for each.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Build a list of 15 qualified businesses with contact route and specific opportunity.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 20 — Business setup: outreach rehearsal
**Daily outcome:** Personalise 5 opening messages and practise explaining your offer in one or two sentences.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Write 5 personalised website pitches referencing the business's actual online presence; prepare a demo link.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Personalise 5 opening messages and prepare the relevant sample link for each.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 21 — Client acquisition: first push
**Daily outcome:** Send 5 personalised DMs/emails to qualified prospects and record each contact.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 5 personalised pitches to businesses with a clear website opportunity; log every message and response.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 5 personalised DMs/emails to qualified prospects and log each contact.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 22 — Client acquisition: expand
**Daily outcome:** Send 10 personalised messages; follow up with anyone contacted earlier who has not replied.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 10 pitches; include a relevant sample/demo and a simple question about their current website needs.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 personalised messages; follow up with earlier prospects who have not replied.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 23 — Client acquisition: improve pitch
**Daily outcome:** Review replies and objections; improve your pitch, then send 10 more targeted messages.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Review responses; improve your pitch and offer a quick homepage audit to suitable prospects; send 10 messages.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 targeted messages with a relevant portfolio sample or a specific observation about each business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 24 — Client acquisition: proof-led selling
**Daily outcome:** Send 10 messages that include a relevant portfolio sample or a specific observation about the business.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 10 proof-led pitches with one specific website improvement each; do not send generic bulk messages.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 targeted messages with a relevant portfolio sample or a specific observation about each business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 25 — Client acquisition: follow-up
**Daily outcome:** Follow up with 5–10 warm prospects; add 5 new qualified prospects to your list.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Follow up with 5–10 prospects; add 5 new businesses with a clear website gap to your lead list.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Follow up with 5–10 warm prospects and add 5 new qualified businesses to your lead tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 26 — Client acquisition: custom concept
**Daily outcome:** Create one small, clearly labelled concept for a high-fit prospect; send 5 personalised pitches around it.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Create a tailored homepage concept for one high-fit prospect and send it as a conversation starter, not unpaid full work.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Create one small concept for a high-fit prospect and send 5 personalised pitches around the idea.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 27 — Client acquisition: proposal
**Daily outcome:** Prepare and send a simple proposal or package recommendation to each genuinely interested prospect; contact 5 new leads.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send proposals to interested prospects; clearly state scope, timeline, price, 50% upfront if agreed, and next step.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send proposals to interested prospects and contact 5 new qualified leads.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 28 — Client acquisition: close and deliver
**Daily outcome:** Follow up on open conversations, ask directly for the next step, and begin or simulate a complete client delivery workflow.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Follow up on proposals and ask qualified prospects for a decision; practise the onboarding and project-start process.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Follow up on open proposals and ask qualified prospects directly for the next step.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 29 — Client acquisition: delivery quality
**Daily outcome:** Complete a polished deliverable or portfolio simulation; request feedback/testimonial permission where appropriate; send 5 follow-ups.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Polish a complete website demo or deliver an agreed client milestone; test all pages, forms and mobile behaviour.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 5 follow-ups, update every lead status and complete one polished delivery or delivery simulation.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 30 — Review and next pipeline
**Daily outcome:** Review results, identify the strongest niche/message, organise all leads and next steps, and set a 7-day follow-up plan.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Review leads, replies, proposals and conversion; identify the best niche and prepare the next 7 days of follow-ups.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Create a one-page 30-day results review and a dated 7-day follow-up pipeline.
5. Review replies, conversations, proposals and next steps; schedule follow-ups for every warm lead.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write your next 7-day action list with the exact prospects to contact, follow-ups due and portfolio item to improve.

### Daily task plan — AI Product Photography

#### Day 1 — Foundation: offer and direction
**Daily outcome:** Choose one business niche and define the service you want to sell.

1. Study commercial product-image basics: lighting, composition, product accuracy and audience fit.
2. Learn the basics of commercial product imagery: product accuracy, lighting, composition, background and brand consistency.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Choose one niche and write down the type of business you want to serve.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 2 — Foundation: tool setup
**Daily outcome:** Set up your chosen tools and create a simple working folder for briefs, assets, exports and proof.

1. Study one focused tutorial on the chosen image-generation workflow and prompt structure.
2. Use ChatGPT or Gemini to develop a visual concept and prompt; create one product scene with ElevenLabs Creative or your chosen image workflow.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Find 5 businesses in that niche and note one specific improvement opportunity for each.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 3 — Foundation: market research
**Daily outcome:** Study 5 businesses in your chosen niche and note what their current visuals or website are missing.

1. Study how product brands use lifestyle, studio and campaign imagery for different audiences.
2. Create 2 distinct product-photo directions for the same item; compare which better fits the intended customer.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Find 5 more businesses in the same niche; compare their needs and choose the strongest-fit segment.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 4 — Foundation: social presence
**Daily outcome:** Optimise your Instagram profile: clear service bio, profile image, contact route and portfolio direction.

1. Study a focused lesson on product cut-outs, clean backgrounds and image finishing.
2. Use PhotoRoom or Canva to clean up, compose and export the image; check product shape, label and text accuracy.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Optimise your Instagram service profile and add a clear contact route.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 5 — Foundation: first public proof
**Daily outcome:** Publish one useful post introducing your service or showing an early sample; identify 10 suitable prospects.

1. Study how to present product-image samples as a clear commercial portfolio.
2. Create one polished sample for a real product category and capture the prompt/process as proof.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Publish one introductory/sample post and identify 10 suitable businesses to approach later.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 6 — Skill execution: core workflow
**Daily outcome:** Follow one focused tutorial and reproduce the workflow without copying the tutorial's final output.

1. Study one lighting or composition technique and apply it to today's product visual.
2. Practise three lighting or background styles for one product while preserving the product's identity.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Identify 5 businesses whose online presence or content gives you a useful practice brief.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 7 — Skill execution: variations
**Daily outcome:** Create 2 variations of the same deliverable for different business types or audiences.

1. Study how to preserve product identity while changing scene, background or styling.
2. Create a lifestyle scene and a clean studio scene for the same product; make both commercially usable.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Save 5 relevant prospects and note the service gap you could help solve.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 8 — Skill execution: quality control
**Daily outcome:** Improve yesterday's work; check consistency, realism, spelling, layout and export quality.

1. Study image quality control: labels, geometry, shadows, text and unwanted artefacts.
2. Inspect outputs for distorted packaging, incorrect labels, extra objects, shadows and unrealistic product details; correct defects.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Research 5 more businesses and identify the decision-maker or best contact route.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 9 — Skill execution: speed
**Daily outcome:** Repeat the workflow from a blank start and record how long it takes.

1. Study one workflow improvement that reduces the time needed to produce a usable image.
2. Repeat the workflow from a blank start and record the time required to produce a usable visual.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Write 3 personalised opening lines based on actual observations, not generic sales claims.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 10 — Skill execution: niche challenge
**Daily outcome:** Create one deliverable for a real business category and write a short explanation of the business problem it solves.

1. Study a product campaign example in your chosen niche and identify its visual strategy.
2. Create a small campaign set of 3 coordinated visuals for one product and explain the intended use of each.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Select the 10 strongest prospects and organise them in a simple lead tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 11 — Portfolio: strongest sample
**Daily outcome:** Create your strongest portfolio-ready sample for your chosen niche.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Produce a hero product image with strong composition, realistic lighting and clear product visibility.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Identify 5 businesses that match the audience for your first portfolio sample.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 12 — Portfolio: second sample
**Daily outcome:** Create a second sample with a different style, product or business use case.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Create a second sample for a different category such as beauty, food, fashion accessory or home product.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Match each of your best 3 samples to a business type that could use it.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 13 — Portfolio: third sample
**Daily outcome:** Create a third sample that demonstrates a different capability, not just a colour variation.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Create a third sample showing a different use case, such as lifestyle placement, seasonal campaign or social advert.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Ask 2 people for feedback on whether your samples look useful and credible to a business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 14 — Portfolio: case study
**Daily outcome:** Turn one sample into a mini case study: brief, problem, approach, deliverable and intended business value.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Write a mini case study covering product, target customer, visual direction and how the images could be used.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Identify 5 businesses and write one specific idea for each using your portfolio work.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 15 — Portfolio: publish and review
**Daily outcome:** Publish or organise your best 3 samples; ask 2 people for specific feedback and make one improvement.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Organise and publish your best 3 samples with clear labels; request specific feedback from 2 people and improve one image.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Publish or share your best 3 samples and add 5 qualified prospects to your tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 16 — Business setup: offer
**Daily outcome:** Write one clear service offer with deliverables, turnaround time and the type of business it suits.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Define a product-visual package: number of images, formats, concept options, turnaround and revision limit.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Write a one-sentence offer that names the customer, service and business benefit.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 17 — Business setup: pricing
**Daily outcome:** Set a starter price or package range; define what is included and what counts as extra work.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Research 5 comparable creative offers; set a starter price based on the number and complexity of images.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Compare 5 relevant service offers and decide your starter package and price range.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 18 — Business setup: sales assets
**Daily outcome:** Prepare a short pitch, a simple proposal/brief template and a clear call to action.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Prepare a short client brief asking for product photos, brand references, audience, campaign goal and deliverable sizes.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Prepare a short pitch and a simple proposal/brief template.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 19 — Business setup: prospect list
**Daily outcome:** Build a list of 15 qualified businesses in one niche; record their name, contact route and one specific opportunity.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Find 15 product-based businesses whose product images could be improved; record one visual opportunity for each.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Build a list of 15 qualified businesses with contact route and specific opportunity.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 20 — Business setup: outreach rehearsal
**Daily outcome:** Personalise 5 opening messages and practise explaining your offer in one or two sentences.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Write 5 personalised pitches that mention a specific product and the visual concept you could create for it.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Personalise 5 opening messages and prepare the relevant sample link for each.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 21 — Client acquisition: first push
**Daily outcome:** Send 5 personalised DMs/emails to qualified prospects and record each contact.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 5 personalised pitches to suitable brands; include a relevant sample and log the contact.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 5 personalised DMs/emails to qualified prospects and log each contact.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 22 — Client acquisition: expand
**Daily outcome:** Send 10 personalised messages; follow up with anyone contacted earlier who has not replied.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 10 targeted messages; use a relevant before/after or portfolio example where available.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 personalised messages; follow up with earlier prospects who have not replied.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 23 — Client acquisition: improve pitch
**Daily outcome:** Review replies and objections; improve your pitch, then send 10 more targeted messages.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Review replies and objections; improve your offer and send 10 more personalised messages.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 targeted messages with a relevant portfolio sample or a specific observation about each business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 24 — Client acquisition: proof-led selling
**Daily outcome:** Send 10 messages that include a relevant portfolio sample or a specific observation about the business.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 10 proof-led pitches with a concise idea for one product from each brand; avoid generic mass messages.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 targeted messages with a relevant portfolio sample or a specific observation about each business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 25 — Client acquisition: follow-up
**Daily outcome:** Follow up with 5–10 warm prospects; add 5 new qualified prospects to your list.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Follow up with 5–10 warm prospects and add 5 new qualified product businesses to your lead list.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Follow up with 5–10 warm prospects and add 5 new qualified businesses to your lead tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 26 — Client acquisition: custom concept
**Daily outcome:** Create one small, clearly labelled concept for a high-fit prospect; send 5 personalised pitches around it.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Create one small concept image for a high-fit prospect using clearly identified speculative/sample work; pitch the idea.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Create one small concept for a high-fit prospect and send 5 personalised pitches around the idea.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 27 — Client acquisition: proposal
**Daily outcome:** Prepare and send a simple proposal or package recommendation to each genuinely interested prospect; contact 5 new leads.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send proposals to interested brands with image quantity, usage/deliverables, timeline, price and payment terms.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send proposals to interested prospects and contact 5 new qualified leads.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 28 — Client acquisition: close and deliver
**Daily outcome:** Follow up on open conversations, ask directly for the next step, and begin or simulate a complete client delivery workflow.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Follow up on proposals; ask qualified prospects for a decision and practise the product-brief/onboarding process.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Follow up on open proposals and ask qualified prospects directly for the next step.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 29 — Client acquisition: delivery quality
**Daily outcome:** Complete a polished deliverable or portfolio simulation; request feedback/testimonial permission where appropriate; send 5 follow-ups.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Complete a polished product-image set or an agreed client milestone; check consistency, exports and requested formats.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 5 follow-ups, update every lead status and complete one polished delivery or delivery simulation.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 30 — Review and next pipeline
**Daily outcome:** Review results, identify the strongest niche/message, organise all leads and next steps, and set a 7-day follow-up plan.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Review leads, replies, proposals and conversion; identify the best niche and prepare the next 7 days of follow-ups.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Create a one-page 30-day results review and a dated 7-day follow-up pipeline.
5. Review replies, conversations, proposals and next steps; schedule follow-ups for every warm lead.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write your next 7-day action list with the exact prospects to contact, follow-ups due and portfolio item to improve.

### Daily task plan — AI Video Creation

#### Day 1 — Foundation: offer and direction
**Daily outcome:** Choose one business niche and define the service you want to sell.

1. Study the structure of a short advert: hook, product reveal, benefit and call to action.
2. Learn the structure of a short advert: hook, problem/desire, product reveal, benefit, proof and call to action.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Choose one niche and write down the type of business you want to serve.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 2 — Foundation: tool setup
**Daily outcome:** Set up your chosen tools and create a simple working folder for briefs, assets, exports and proof.

1. Study one focused tutorial on the selected video-generation workflow and shot prompting.
2. Use Google Flow or Kling AI to generate a short test sequence; use ElevenLabs for voice where needed and CapCut to edit.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Find 5 businesses in that niche and note one specific improvement opportunity for each.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 3 — Foundation: market research
**Daily outcome:** Study 5 businesses in your chosen niche and note what their current visuals or website are missing.

1. Study how short-form ads use hooks, pacing and visual variation to hold attention.
2. Create 2 different hooks for the same product or service; compare clarity and attention value.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Find 5 more businesses in the same niche; compare their needs and choose the strongest-fit segment.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 4 — Foundation: social presence
**Daily outcome:** Optimise your Instagram profile: clear service bio, profile image, contact route and portfolio direction.

1. Study a focused lesson on editing, sound, subtitles and vertical-video exports.
2. Practise shot continuity, aspect ratio, pacing, subtitles, sound and export settings in CapCut.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Optimise your Instagram service profile and add a clear contact route.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 5 — Foundation: first public proof
**Daily outcome:** Publish one useful post introducing your service or showing an early sample; identify 10 suitable prospects.

1. Study how to present a short video sample as a commercial portfolio piece.
2. Produce one short sample advert for a realistic business category and save the final video plus process proof.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the working file, prompt/brief and a screenshot showing today's setup or research.
5. Publish one introductory/sample post and identify 10 suitable businesses to approach later.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 6 — Skill execution: core workflow
**Daily outcome:** Follow one focused tutorial and reproduce the workflow without copying the tutorial's final output.

1. Study shot planning and continuity for a short AI-generated sequence.
2. Generate a sequence of 3–4 shots that share a consistent subject, product and visual direction.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Identify 5 businesses whose online presence or content gives you a useful practice brief.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 7 — Skill execution: variations
**Daily outcome:** Create 2 variations of the same deliverable for different business types or audiences.

1. Study one technique for improving motion, subject or product consistency.
2. Create a second video style, such as UGC-style, product commercial or service explainer; keep claims truthful.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Save 5 relevant prospects and note the service gap you could help solve.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 8 — Skill execution: quality control
**Daily outcome:** Improve yesterday's work; check consistency, realism, spelling, layout and export quality.

1. Study video quality control: continuity, audio, subtitles, pacing and export settings.
2. Review motion, hands, faces, product consistency, voice timing, subtitles and audio; regenerate or edit weak sections.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Research 5 more businesses and identify the decision-maker or best contact route.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 9 — Skill execution: speed
**Daily outcome:** Repeat the workflow from a blank start and record how long it takes.

1. Study one workflow improvement that reduces the time needed to produce a usable short video.
2. Recreate the workflow from a blank start and record how long it takes to deliver a usable short video.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Write 3 personalised opening lines based on actual observations, not generic sales claims.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 10 — Skill execution: niche challenge
**Daily outcome:** Create one deliverable for a real business category and write a short explanation of the business problem it solves.

1. Study an effective advert in your chosen niche and identify its creative structure.
2. Create a 15–30 second concept with a clear hook, product/service benefit and CTA.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Export today's best output and save a screenshot of the workflow plus the finished result.
5. Select the 10 strongest prospects and organise them in a simple lead tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 11 — Portfolio: strongest sample
**Daily outcome:** Create your strongest portfolio-ready sample for your chosen niche.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Produce a polished short commercial with a defined audience, hook, visual sequence, voice/music and CTA.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Identify 5 businesses that match the audience for your first portfolio sample.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 12 — Portfolio: second sample
**Daily outcome:** Create a second sample with a different style, product or business use case.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Create a second sample for a different business category or campaign objective.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Match each of your best 3 samples to a business type that could use it.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 13 — Portfolio: third sample
**Daily outcome:** Create a third sample that demonstrates a different capability, not just a colour variation.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Create a third sample in a distinct format, such as UGC-style, product showcase or business promo.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Ask 2 people for feedback on whether your samples look useful and credible to a business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 14 — Portfolio: case study
**Daily outcome:** Turn one sample into a mini case study: brief, problem, approach, deliverable and intended business value.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Write a mini case study covering the brief, audience, creative angle, production process and intended use.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Identify 5 businesses and write one specific idea for each using your portfolio work.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 15 — Portfolio: publish and review
**Daily outcome:** Publish or organise your best 3 samples; ask 2 people for specific feedback and make one improvement.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Publish or organise your best 3 samples; request specific feedback from 2 people and improve one edit.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Add today's improved sample to your portfolio folder with a clear title and one-line description.
5. Publish or share your best 3 samples and add 5 qualified prospects to your tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 16 — Business setup: offer
**Daily outcome:** Write one clear service offer with deliverables, turnaround time and the type of business it suits.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Define a video package: duration, format, number of versions, voiceover/subtitles, turnaround and revision limit.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Write a one-sentence offer that names the customer, service and business benefit.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 17 — Business setup: pricing
**Daily outcome:** Set a starter price or package range; define what is included and what counts as extra work.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Research 5 comparable video-ad offers; set a starter price based on complexity, duration and number of scenes.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Compare 5 relevant service offers and decide your starter package and price range.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 18 — Business setup: sales assets
**Daily outcome:** Prepare a short pitch, a simple proposal/brief template and a clear call to action.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Prepare a client brief covering product/service, audience, offer, platform, CTA, brand assets and required format.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Prepare a short pitch and a simple proposal/brief template.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 19 — Business setup: prospect list
**Daily outcome:** Build a list of 15 qualified businesses in one niche; record their name, contact route and one specific opportunity.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Find 15 businesses that could benefit from short-form video; record one campaign idea for each.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Build a list of 15 qualified businesses with contact route and specific opportunity.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 20 — Business setup: outreach rehearsal
**Daily outcome:** Personalise 5 opening messages and practise explaining your offer in one or two sentences.

1. Study one short lesson on portfolio presentation, pricing or the client problem your service solves; apply one takeaway today.
2. Write 5 personalised pitches referencing a specific product/service and the video angle you would create.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Save the offer, pricing, pitch or prospect tracker update as a reusable business asset.
5. Personalise 5 opening messages and prepare the relevant sample link for each.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write one lesson from today's work and one improvement to apply tomorrow.

#### Day 21 — Client acquisition: first push
**Daily outcome:** Send 5 personalised DMs/emails to qualified prospects and record each contact.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 5 personalised pitches with a relevant sample; record contacts and responses.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 5 personalised DMs/emails to qualified prospects and log each contact.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 22 — Client acquisition: expand
**Daily outcome:** Send 10 personalised messages; follow up with anyone contacted earlier who has not replied.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 10 targeted messages; link a relevant sample and state the business outcome the video could support.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 personalised messages; follow up with earlier prospects who have not replied.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 23 — Client acquisition: improve pitch
**Daily outcome:** Review replies and objections; improve your pitch, then send 10 more targeted messages.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Review responses and objections; improve your pitch and send 10 more targeted messages.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 targeted messages with a relevant portfolio sample or a specific observation about each business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 24 — Client acquisition: proof-led selling
**Daily outcome:** Send 10 messages that include a relevant portfolio sample or a specific observation about the business.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send 10 proof-led pitches with a short hook or concept tailored to each business.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 10 targeted messages with a relevant portfolio sample or a specific observation about each business.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 25 — Client acquisition: follow-up
**Daily outcome:** Follow up with 5–10 warm prospects; add 5 new qualified prospects to your list.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Follow up with 5–10 warm prospects and add 5 new qualified businesses to your lead list.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Follow up with 5–10 warm prospects and add 5 new qualified businesses to your lead tracker.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 26 — Client acquisition: custom concept
**Daily outcome:** Create one small, clearly labelled concept for a high-fit prospect; send 5 personalised pitches around it.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Create a short concept or storyboard for one high-fit prospect and send it as a sample idea, not a full unpaid advert.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Create one small concept for a high-fit prospect and send 5 personalised pitches around the idea.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 27 — Client acquisition: proposal
**Daily outcome:** Prepare and send a simple proposal or package recommendation to each genuinely interested prospect; contact 5 new leads.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Send proposals to interested prospects with duration, deliverables, timeline, price and payment terms.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send proposals to interested prospects and contact 5 new qualified leads.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 28 — Client acquisition: close and deliver
**Daily outcome:** Follow up on open conversations, ask directly for the next step, and begin or simulate a complete client delivery workflow.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Follow up on proposals; ask qualified prospects for a decision and practise the video brief/onboarding process.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Follow up on open proposals and ask qualified prospects directly for the next step.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 29 — Client acquisition: delivery quality
**Daily outcome:** Complete a polished deliverable or portfolio simulation; request feedback/testimonial permission where appropriate; send 5 follow-ups.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Complete a polished video or agreed client milestone; check pacing, audio, subtitles, aspect ratio and exports.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Record messages sent, replies received, follow-ups due and the next action for each warm prospect.
5. Send 5 follow-ups, update every lead status and complete one polished delivery or delivery simulation.
6. Update your progress record with what you completed, the time spent and the next action.
7. Update your lead tracker with the contact date, reply status and next follow-up date.

#### Day 30 — Review and next pipeline
**Daily outcome:** Review results, identify the strongest niche/message, organise all leads and next steps, and set a 7-day follow-up plan.

1. Study one short lesson or example on prospecting, personalised outreach, follow-up or proposals; use one takeaway in today's client-acquisition work.
2. Review leads, replies, proposals and conversion; identify the best niche and prepare the next 7 days of follow-ups.
3. Review the result against the task goal; correct one visible quality issue before moving on.
4. Create a one-page 30-day results review and a dated 7-day follow-up pipeline.
5. Review replies, conversations, proposals and next steps; schedule follow-ups for every warm lead.
6. Update your progress record with what you completed, the time spent and the next action.
7. Write your next 7-day action list with the exact prospects to contact, follow-ups due and portfolio item to improve.


### Resources

Resources support the task being completed; they are not a separate course. Attach only the most relevant link to each task. Participants should watch only what they need, then apply it immediately.

#### Shared client-acquisition resources

- [Choosing a niche for a freelance creative service — YouTube search](https://www.youtube.com/results?search_query=how+to+choose+a+niche+for+freelance+creative+services)
- [Building a portfolio with sample projects — YouTube search](https://www.youtube.com/results?search_query=how+to+build+a+freelance+portfolio+with+spec+projects)
- [Optimising an Instagram profile for a service business — YouTube search](https://www.youtube.com/results?search_query=how+to+optimise+instagram+profile+for+freelancers)
- [Finding business leads on Instagram — YouTube search](https://www.youtube.com/results?search_query=how+to+find+business+leads+on+instagram+for+freelancers)
- [Personalised cold DMs for creative freelancers — YouTube search](https://www.youtube.com/results?search_query=personalised+cold+dm+outreach+for+creative+freelancers)
- [Follow-up messages and handling objections — YouTube search](https://www.youtube.com/results?search_query=freelance+client+follow+up+messages+and+handling+objections)
- [Writing a simple freelance proposal — YouTube search](https://www.youtube.com/results?search_query=how+to+write+a+simple+freelance+proposal)
- [Client onboarding and project briefs — YouTube search](https://www.youtube.com/results?search_query=freelance+client+onboarding+brief+and+workflow)

#### AI Website Creation resources

- [Lovable website builder tutorial — YouTube search](https://www.youtube.com/results?search_query=Lovable+AI+website+builder+full+tutorial)
- [Base44 website/app building tutorial — YouTube search](https://www.youtube.com/results?search_query=Base44+website+builder+tutorial)
- [Claude for website planning and building — YouTube search](https://www.youtube.com/results?search_query=Claude+AI+build+website+tutorial)
- [ChatGPT for website structure and copy — YouTube search](https://www.youtube.com/results?search_query=ChatGPT+website+structure+copywriting+workflow)
- [Responsive website testing — YouTube search](https://www.youtube.com/results?search_query=how+to+test+responsive+website+mobile+desktop)

#### AI Product Photography resources

- [ElevenLabs Creative product photography — YouTube search](https://www.youtube.com/results?search_query=ElevenLabs+Creative+AI+product+photography+tutorial)
- [ChatGPT product photography prompts — YouTube search](https://www.youtube.com/results?search_query=ChatGPT+AI+product+photography+prompts+workflow)
- [Gemini product-image concepts — YouTube search](https://www.youtube.com/results?search_query=Google+Gemini+AI+product+photography+workflow)
- [PhotoRoom product image editing — YouTube search](https://www.youtube.com/results?search_query=PhotoRoom+product+photography+editing+tutorial)
- [Canva product advert design — YouTube search](https://www.youtube.com/results?search_query=Canva+product+advert+design+tutorial)

#### AI Video Creation resources

- [Google Flow video generation — YouTube search](https://www.youtube.com/results?search_query=Google+Flow+AI+video+generation+tutorial)
- [Kling AI video generation — YouTube search](https://www.youtube.com/results?search_query=Kling+AI+video+generation+workflow+tutorial)
- [ElevenLabs voice generation — YouTube search](https://www.youtube.com/results?search_query=ElevenLabs+AI+voiceover+tutorial)
- [CapCut short-form advert editing — YouTube search](https://www.youtube.com/results?search_query=CapCut+short+form+commercial+editing+tutorial)
- [AI video shot planning and consistency — YouTube search](https://www.youtube.com/results?search_query=AI+video+consistent+characters+shot+planning+tutorial)

### Evidence examples

- Website track: screenshot of the website, mobile preview, page section, published portfolio or prospect audit.
- Product photography track: screenshot of the generated image, editing workspace, final image set or published portfolio.
- Video track: screenshot/frame from the finished video, storyboard, editing timeline or published portfolio.
- Client acquisition: screenshot of the prospect tracker or sent message, with third-party personal information hidden where practical.
- A screenshot must demonstrate work completed, not merely that a tutorial was opened.

### Roadmap success measures

Track practical outputs: portfolio samples published, qualified prospects identified, personalised messages sent, follow-ups completed, replies received, proposals sent and deliverables completed. Use confirmed task points for the leaderboard; do not rank participants by unverified income claims.

### Tool guidance

Use the tools already selected for each track:
- **AI Website Creation:** Lovable, Base44, Claude and ChatGPT.
- **AI Product Photography:** ChatGPT, Gemini, ElevenLabs Creative, Canva and PhotoRoom.
- **AI Video Creation:** Google Flow, Kling AI, CapCut and ElevenLabs.

Keep tasks focused on the outcome rather than a particular tool version. Do not reintroduce Runway or Google Whisk.
