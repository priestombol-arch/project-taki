-- 001_tracks.sql
-- Seed the 3 fixed Project Taki learning & execution tracks

insert into public.tracks (slug, name, description, is_active)
values
  (
    'ai-website-creation',
    'AI Website Creation',
    'Use AI-assisted builders and workflows to design, build, and pitch conversion-focused websites for businesses.',
    true
  ),
  (
    'ai-product-photography',
    'AI Product Photography',
    'Create commercial product visuals, lifestyle scenes, and campaign sets with AI tools as a paid creative service.',
    true
  ),
  (
    'ai-video-creation',
    'AI Video Creation',
    'Produce short-form AI commercials, hooks, and branded video adverts that help businesses attract customers.',
    true
  )
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  is_active = excluded.is_active;
