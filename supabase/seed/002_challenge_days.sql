-- 002_challenge_days.sql
-- Seed the 30-day Project Taki schedule: December 2–31, 2026

insert into public.challenge_days (day_number, scheduled_date, title, overview, phase, is_published)
values
  (1,  '2026-12-02', 'Foundation: offer and direction', 'Choose one business niche and define the service you want to sell.', 'Foundation', true),
  (2,  '2026-12-03', 'Foundation: tool setup', 'Set up your chosen tools and create a simple working folder for briefs, assets, exports and proof.', 'Foundation', true),
  (3,  '2026-12-04', 'Foundation: market research', 'Study 5 businesses in your chosen niche and note what their current visuals or website are missing.', 'Foundation', true),
  (4,  '2026-12-05', 'Foundation: social presence', 'Optimise your Instagram profile: clear service bio, profile image, contact route and portfolio direction.', 'Foundation', true),
  (5,  '2026-12-06', 'Foundation: first public proof', 'Publish one useful post introducing your service or showing an early sample; identify 10 suitable prospects.', 'Foundation', true),
  (6,  '2026-12-07', 'Skill execution: core workflow', 'Follow one focused tutorial and reproduce the workflow without copying the tutorial''s final output.', 'Skill execution', true),
  (7,  '2026-12-08', 'Skill execution: variations', 'Create 2 variations of the same deliverable for different business types or audiences.', 'Skill execution', true),
  (8,  '2026-12-09', 'Skill execution: quality control', 'Improve yesterday''s work; check consistency, realism, spelling, layout and export quality.', 'Skill execution', true),
  (9,  '2026-12-10', 'Skill execution: speed', 'Repeat the workflow from a blank start and record how long it takes.', 'Skill execution', true),
  (10, '2026-12-11', 'Skill execution: niche challenge', 'Create one deliverable for a real business category and write a short explanation of the business problem it solves.', 'Skill execution', true),
  (11, '2026-12-12', 'Portfolio: strongest sample', 'Create your strongest portfolio-ready sample for your chosen niche.', 'Portfolio', true),
  (12, '2026-12-13', 'Portfolio: second sample', 'Create a second sample with a different style, product or business use case.', 'Portfolio', true),
  (13, '2026-12-14', 'Portfolio: third sample', 'Create a third sample that demonstrates a different capability, not just a colour variation.', 'Portfolio', true),
  (14, '2026-12-15', 'Portfolio: case study', 'Turn one sample into a mini case study: brief, problem, approach, deliverable and intended business value.', 'Portfolio', true),
  (15, '2026-12-16', 'Portfolio: publish and review', 'Publish or organise your best 3 samples; ask 2 people for specific feedback and make one improvement.', 'Portfolio', true),
  (16, '2026-12-17', 'Business setup: offer', 'Write one clear service offer with deliverables, turnaround time and the type of business it suits.', 'Business setup', true),
  (17, '2026-12-18', 'Business setup: pricing', 'Set a starter price or package range; define what is included and what counts as extra work.', 'Business setup', true),
  (18, '2026-12-19', 'Business setup: sales assets', 'Prepare a short pitch, a simple proposal/brief template and a clear call to action.', 'Business setup', true),
  (19, '2026-12-20', 'Business setup: prospect list', 'Build a list of 15 qualified businesses in one niche; record their name, contact route and one specific opportunity.', 'Business setup', true),
  (20, '2026-12-21', 'Business setup: outreach rehearsal', 'Personalise 5 opening messages and practise explaining your offer in one or two sentences.', 'Business setup', true),
  (21, '2026-12-22', 'Client acquisition: first push', 'Send 5 personalised DMs/emails to qualified prospects and record each contact.', 'Client acquisition and delivery', true),
  (22, '2026-12-23', 'Client acquisition: expand', 'Send 10 personalised messages; follow up with anyone contacted earlier who has not replied.', 'Client acquisition and delivery', true),
  (23, '2026-12-24', 'Client acquisition: improve pitch', 'Review replies and objections; improve your pitch, then send 10 more targeted messages.', 'Client acquisition and delivery', true),
  (24, '2026-12-25', 'Client acquisition: proof-led selling', 'Send 10 messages that include a relevant portfolio sample or a specific observation about the business.', 'Client acquisition and delivery', true),
  (25, '2026-12-26', 'Client acquisition: follow-up', 'Follow up with 5–10 warm prospects; add 5 new qualified prospects to your list.', 'Client acquisition and delivery', true),
  (26, '2026-12-27', 'Client acquisition: custom concept', 'Create one small, clearly labelled concept for a high-fit prospect; send 5 personalised pitches around it.', 'Client acquisition and delivery', true),
  (27, '2026-12-28', 'Client acquisition: proposal', 'Prepare and send a simple proposal or package recommendation to each genuinely interested prospect; contact 5 new leads.', 'Client acquisition and delivery', true),
  (28, '2026-12-29', 'Client acquisition: close and deliver', 'Follow up on open conversations, ask directly for the next step, and begin or simulate a complete client delivery workflow.', 'Client acquisition and delivery', true),
  (29, '2026-12-30', 'Client acquisition: delivery quality', 'Complete a polished deliverable or portfolio simulation; request feedback/testimonial permission where appropriate; send 5 follow-ups.', 'Client acquisition and delivery', true),
  (30, '2026-12-31', 'Review and next pipeline', 'Review results, identify the strongest niche/message, organise all leads and next steps, and set a 7-day follow-up plan.', 'Review and next pipeline', true)
on conflict (day_number) do update
set
  scheduled_date = excluded.scheduled_date,
  title = excluded.title,
  overview = excluded.overview,
  phase = excluded.phase,
  is_published = excluded.is_published;
