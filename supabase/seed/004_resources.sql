-- 004_resources.sql
-- Seed curated learning resources (YouTube search links from the Product PRD)

delete from public.resources;

insert into public.resources (title, description, track_id, topic, url, resource_type, sort_order, is_published)
values
  -- Shared client-acquisition resources (track_id = NULL)
  ('Choosing a niche for a freelance creative service', 'Learn how to select a focused, reachable business niche for your AI service.', null, 'Client Acquisition', 'https://www.youtube.com/results?search_query=how+to+choose+a+niche+for+freelance+creative+services', 'youtube_search', 1, true),
  ('Building a portfolio with sample projects', 'Structure spec samples and mini case studies that demonstrate business value.', null, 'Portfolio', 'https://www.youtube.com/results?search_query=how+to+build+a+freelance+portfolio+with+spec+projects', 'youtube_search', 2, true),
  ('Optimising an Instagram profile for a service business', 'Set up a clear bio, service positioning, and contact route on Instagram.', null, 'Social Presence', 'https://www.youtube.com/results?search_query=how+to+optimise+instagram+profile+for+freelancers', 'youtube_search', 3, true),
  ('Finding business leads on Instagram', 'Discover and qualify local and online businesses that need your service.', null, 'Prospecting', 'https://www.youtube.com/results?search_query=how+to+find+business+leads+on+instagram+for+freelancers', 'youtube_search', 4, true),
  ('Personalised cold DMs for creative freelancers', 'Craft specific, observation-led outreach messages without generic spam.', null, 'Outreach', 'https://www.youtube.com/results?search_query=personalised+cold+dm+outreach+for+creative+freelancers', 'youtube_search', 5, true),
  ('Follow-up messages and handling objections', 'Follow up professionally with warm prospects and address common questions.', null, 'Outreach', 'https://www.youtube.com/results?search_query=freelance+client+follow+up+messages+and+handling+objections', 'youtube_search', 6, true),
  ('Writing a simple freelance proposal', 'Present scope, deliverables, timeline, and pricing clearly.', null, 'Sales Assets', 'https://www.youtube.com/results?search_query=how+to+write+a+simple+freelance+proposal', 'youtube_search', 7, true),
  ('Client onboarding and project briefs', 'Collect brand assets, goals, and requirements smoothly before delivery.', null, 'Delivery', 'https://www.youtube.com/results?search_query=freelance+client+onboarding+brief+and+workflow', 'youtube_search', 8, true),

  -- AI Website Creation resources
  ('Lovable website builder tutorial', 'Build responsive landing pages and web drafts rapidly with Lovable.', (select id from public.tracks where slug = 'ai-website-creation'), 'Website Builders', 'https://www.youtube.com/results?search_query=Lovable+AI+website+builder+full+tutorial', 'youtube_search', 10, true),
  ('Base44 website/app building tutorial', 'Generate and iterate full pages and web components in Base44.', (select id from public.tracks where slug = 'ai-website-creation'), 'Website Builders', 'https://www.youtube.com/results?search_query=Base44+website+builder+tutorial', 'youtube_search', 11, true),
  ('Claude for website planning and building', 'Use Claude to structure copy, layouts, and clean responsive pages.', (select id from public.tracks where slug = 'ai-website-creation'), 'AI Workflow', 'https://www.youtube.com/results?search_query=Claude+AI+build+website+tutorial', 'youtube_search', 12, true),
  ('ChatGPT for website structure and copy', 'Draft conversion-focused page sections, headlines, and calls to action.', (select id from public.tracks where slug = 'ai-website-creation'), 'Copy & Structure', 'https://www.youtube.com/results?search_query=ChatGPT+website+structure+copywriting+workflow', 'youtube_search', 13, true),
  ('Responsive website testing', 'Audit mobile and desktop breakpoints, forms, and navigation before delivery.', (select id from public.tracks where slug = 'ai-website-creation'), 'Quality Control', 'https://www.youtube.com/results?search_query=how+to+test+responsive+website+mobile+desktop', 'youtube_search', 14, true),

  -- AI Product Photography resources
  ('ElevenLabs Creative product photography', 'Generate commercial product scenes while preserving brand identity.', (select id from public.tracks where slug = 'ai-product-photography'), 'Image Generation', 'https://www.youtube.com/results?search_query=ElevenLabs+Creative+AI+product+photography+tutorial', 'youtube_search', 20, true),
  ('ChatGPT product photography prompts', 'Write detailed lighting, surface, and composition prompts for products.', (select id from public.tracks where slug = 'ai-product-photography'), 'Prompting', 'https://www.youtube.com/results?search_query=ChatGPT+AI+product+photography+prompts+workflow', 'youtube_search', 21, true),
  ('Gemini product-image concepts', 'Explore studio and lifestyle product photography concepts with Gemini.', (select id from public.tracks where slug = 'ai-product-photography'), 'Concepting', 'https://www.youtube.com/results?search_query=Google+Gemini+AI+product+photography+workflow', 'youtube_search', 22, true),
  ('PhotoRoom product image editing', 'Clean up backgrounds, cut-outs, and shadows for commercial exports.', (select id from public.tracks where slug = 'ai-product-photography'), 'Post-Production', 'https://www.youtube.com/results?search_query=PhotoRoom+product+photography+editing+tutorial', 'youtube_search', 23, true),
  ('Canva product advert design', 'Compose finished product visuals into social and campaign adverts.', (select id from public.tracks where slug = 'ai-product-photography'), 'Ad Design', 'https://www.youtube.com/results?search_query=Canva+product+advert+design+tutorial', 'youtube_search', 24, true),

  -- AI Video Creation resources
  ('Google Flow video generation', 'Create AI-generated video clips and camera sequences with Google Flow.', (select id from public.tracks where slug = 'ai-video-creation'), 'Video Generation', 'https://www.youtube.com/results?search_query=Google+Flow+AI+video+generation+tutorial', 'youtube_search', 30, true),
  ('Kling AI video generation', 'Generate smooth commercial shots and product motion with Kling AI.', (select id from public.tracks where slug = 'ai-video-creation'), 'Video Generation', 'https://www.youtube.com/results?search_query=Kling+AI+video+generation+workflow+tutorial', 'youtube_search', 31, true),
  ('ElevenLabs voice generation', 'Produce natural voiceovers and ad narration with ElevenLabs.', (select id from public.tracks where slug = 'ai-video-creation'), 'Audio & Voice', 'https://www.youtube.com/results?search_query=ElevenLabs+AI+voiceover+tutorial', 'youtube_search', 32, true),
  ('CapCut short-form advert editing', 'Assemble hooks, pacing, captions, and sound effects for vertical video ads.', (select id from public.tracks where slug = 'ai-video-creation'), 'Editing', 'https://www.youtube.com/results?search_query=CapCut+short+form+commercial+editing+tutorial', 'youtube_search', 33, true),
  ('AI video shot planning and consistency', 'Maintain visual and character continuity across multi-shot AI videos.', (select id from public.tracks where slug = 'ai-video-creation'), 'Continuity', 'https://www.youtube.com/results?search_query=AI+video+consistent+characters+shot+planning+tutorial', 'youtube_search', 34, true);
