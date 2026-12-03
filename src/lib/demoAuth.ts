import type { User } from '@supabase/supabase-js';
import type {
  ChallengeDay,
  Profile,
  Resource,
  Task,
  TaskSubmission,
  Track,
  TrackSlug,
} from './types';
import { CHALLENGE_DEFAULTS } from './constants';
import { getDateStringInTimezone } from './dates';

/**
 * DEVELOPMENT-ONLY DEMO MODE FLAG.
 * Hard-gated on `import.meta.env.DEV` so it can NEVER activate in production builds.
 * To disable in local development, set `VITE_DEMO_MODE=false` in `.env.local`.
 */
export const isDemoMode =
  import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE !== 'false';

export const DEMO_USER_ID = '00000000-0000-4000-8000-000000000001';

const DEMO_PROFILE_KEY = 'taki_dev_demo_profile';
const DEMO_SUBMISSIONS_KEY = 'taki_dev_demo_submissions';
const DEMO_NOTIF_KEY = 'taki_dev_demo_notifications';

export const DEMO_USER: User = {
  id: DEMO_USER_ID,
  app_metadata: { provider: 'demo', providers: ['demo'] },
  user_metadata: { first_name: 'Taki' },
  aud: 'authenticated',
  confirmation_sent_at: undefined,
  recovery_sent_at: undefined,
  email_change_sent_at: undefined,
  new_email: undefined,
  new_phone: undefined,
  invited_at: undefined,
  action_link: undefined,
  email: 'demo@projecttaki.local',
  phone: '',
  created_at: '2026-12-01T00:00:00.000Z',
  confirmed_at: '2026-12-01T00:00:00.000Z',
  email_confirmed_at: '2026-12-01T00:00:00.000Z',
  phone_confirmed_at: undefined,
  last_sign_in_at: '2026-12-02T00:00:00.000Z',
  role: 'authenticated',
  updated_at: '2026-12-02T00:00:00.000Z',
  identities: [],
  factors: [],
};

export const DEMO_TRACKS: Track[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'ai-website-creation',
    name: 'AI Website Creation',
    description:
      'Use AI-assisted builders and workflows to design, build, and pitch conversion-focused websites for businesses.',
    is_active: true,
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'ai-product-photography',
    name: 'AI Product Photography',
    description:
      'Create commercial product visuals, lifestyle scenes, and campaign sets with AI tools as a paid creative service.',
    is_active: true,
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    slug: 'ai-video-creation',
    name: 'AI Video Creation',
    description:
      'Produce short-form AI commercials, hooks, and branded video adverts that help businesses attract customers.',
    is_active: true,
  },
];

export function getDemoProfile(availableTracks: Track[]): Profile {
  const tracks = availableTracks.length > 0 ? availableTracks : DEMO_TRACKS;
  const defaultTrack = tracks[0];

  try {
    const raw = localStorage.getItem(DEMO_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Profile;
      const matchedTrack =
        tracks.find((t) => t.id === parsed.selected_track_id) ?? defaultTrack;
      return {
        ...parsed,
        selected_track_id: matchedTrack.id,
        track: matchedTrack,
      };
    }
  } catch {
    // Ignore storage errors in dev
  }

  return {
    id: DEMO_USER_ID,
    first_name: 'Taki',
    username: 'taki_demo',
    selected_track_id: defaultTrack.id,
    skill_level: 'beginner',
    daily_time_commitment: '1_to_2h',
    avatar_path: null,
    public_share_token: '22222222-2222-4222-8222-222222222201',
    created_at: '2026-12-01T00:00:00.000Z',
    updated_at: '2026-12-02T00:00:00.000Z',
    track: defaultTrack,
  };
}

export function saveDemoProfile(profile: Profile): Profile {
  try {
    localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors in dev
  }
  return profile;
}

const DAY_TOPICS: Array<{ title: string; overview: string; phase: string }> = [
  { title: 'Foundation: offer and direction', overview: 'Choose one business niche and define the service you want to sell.', phase: 'Foundation' },
  { title: 'Foundation: tool setup', overview: 'Set up your chosen tools and create a simple working folder for briefs, assets, exports and proof.', phase: 'Foundation' },
  { title: 'Foundation: market research', overview: 'Study 5 businesses in your chosen niche and note what their current visuals or website are missing.', phase: 'Foundation' },
  { title: 'Foundation: social presence', overview: 'Optimise your Instagram profile: clear service bio, profile image, contact route and portfolio direction.', phase: 'Foundation' },
  { title: 'Foundation: first public proof', overview: 'Publish one useful post introducing your service or showing an early sample; identify 10 suitable prospects.', phase: 'Foundation' },
  { title: 'Skill execution: core workflow', overview: 'Follow one focused tutorial and reproduce the workflow without copying the tutorial’s final output.', phase: 'Skill execution' },
  { title: 'Skill execution: variations', overview: 'Create 2 variations of the same deliverable for different business types or audiences.', phase: 'Skill execution' },
  { title: 'Skill execution: quality control', overview: 'Improve yesterday’s work; check consistency, realism, spelling, layout and export quality.', phase: 'Skill execution' },
  { title: 'Skill execution: speed', overview: 'Repeat the workflow from a blank start and record how long it takes.', phase: 'Skill execution' },
  { title: 'Skill execution: niche challenge', overview: 'Create one deliverable for a real business category and write a short explanation of the business problem it solves.', phase: 'Skill execution' },
  { title: 'Portfolio: strongest sample', overview: 'Create your strongest portfolio-ready sample for your chosen niche.', phase: 'Portfolio' },
  { title: 'Portfolio: second sample', overview: 'Create a second sample with a different style, product or business use case.', phase: 'Portfolio' },
  { title: 'Portfolio: third sample', overview: 'Create a third sample that demonstrates a different capability, not just a colour variation.', phase: 'Portfolio' },
  { title: 'Portfolio: case study', overview: 'Turn one sample into a mini case study: brief, problem, approach, deliverable and intended business value.', phase: 'Portfolio' },
  { title: 'Portfolio: publish and review', overview: 'Publish or organise your best 3 samples; ask 2 people for specific feedback and make one improvement.', phase: 'Portfolio' },
  { title: 'Business setup: offer', overview: 'Write one clear service offer with deliverables, turnaround time and the type of business it suits.', phase: 'Business setup' },
  { title: 'Business setup: pricing', overview: 'Set a starter price or package range; define what is included and what counts as extra work.', phase: 'Business setup' },
  { title: 'Business setup: sales assets', overview: 'Prepare a short pitch, a simple proposal/brief template and a clear call to action.', phase: 'Business setup' },
  { title: 'Business setup: prospect list', overview: 'Build a list of 15 qualified businesses in one niche; record their name, contact route and one specific opportunity.', phase: 'Business setup' },
  { title: 'Business setup: outreach rehearsal', overview: 'Personalise 5 opening messages and practise explaining your offer in one or two sentences.', phase: 'Business setup' },
  { title: 'Client acquisition: first push', overview: 'Send 5 personalised DMs/emails to qualified prospects and record each contact.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: expand', overview: 'Send 10 personalised messages; follow up with anyone contacted earlier who has not replied.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: improve pitch', overview: 'Review replies and objections; improve your pitch, then send 10 more targeted messages.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: proof-led selling', overview: 'Send 10 messages that include a relevant portfolio sample or a specific observation about the business.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: follow-up', overview: 'Follow up with 5–10 warm prospects; add 5 new qualified prospects to your list.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: custom concept', overview: 'Create one small, clearly labelled concept for a high-fit prospect; send 5 personalised pitches around it.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: proposal', overview: 'Prepare and send a simple proposal or package recommendation to each genuinely interested prospect; contact 5 new leads.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: close and deliver', overview: 'Follow up on open conversations, ask directly for the next step, and begin or simulate a complete client delivery workflow.', phase: 'Client acquisition and delivery' },
  { title: 'Client acquisition: delivery quality', overview: 'Complete a polished deliverable or portfolio simulation; request feedback/testimonial permission where appropriate; send 5 follow-ups.', phase: 'Client acquisition and delivery' },
  { title: 'Review and next pipeline', overview: 'Review results, identify the strongest niche/message, organise all leads and next steps, and set a 7-day follow-up plan.', phase: 'Review and next pipeline' },
];

export const DEMO_CHALLENGE_DAYS: ChallengeDay[] = DAY_TOPICS.map((item, idx) => {
  const dayNumber = idx + 1;
  const dateObj = new Date(Date.UTC(2026, 11, 2 + idx));
  const scheduledDate = dateObj.toISOString().slice(0, 10);
  return {
    id: `33333333-3333-4333-8333-${String(dayNumber).padStart(12, '0')}`,
    day_number: dayNumber,
    scheduled_date: scheduledDate,
    title: item.title,
    overview: item.overview,
    phase: item.phase,
    is_published: true,
  };
});

export function getDemoTasksForDay(
  dayId: string,
  dayNumber: number,
  trackId: string,
  trackSlug: TrackSlug = 'ai-website-creation'
): Task[] {
  const trackLabel =
    trackSlug === 'ai-product-photography'
      ? 'AI product visual'
      : trackSlug === 'ai-video-creation'
      ? 'short AI advert'
      : 'conversion-focused website section';

  const templates: Array<{
    title: string;
    instructions: string;
    category: Task['category'];
    minutes: number;
    resource_url: string | null;
  }> = [
    {
      title: `Study focused Day ${dayNumber} workflow`,
      instructions: `Study one focused tutorial related to your ${trackLabel} deliverable for Day ${dayNumber}, then note one technique to apply immediately.`,
      category: 'learning',
      minutes: 15,
      resource_url: 'https://www.youtube.com/results?search_query=AI+freelance+service+workflow+tutorial',
    },
    {
      title: `Build today's ${trackLabel} deliverable`,
      instructions: `Apply today's workflow to produce a concrete ${trackLabel} asset you can review and save in your working folder.`,
      category: 'execution',
      minutes: 35,
      resource_url: null,
    },
    {
      title: 'Quality-check output and fix one issue',
      instructions: 'Review the result against the task goal and correct one visible quality issue before moving on.',
      category: 'practice',
      minutes: 15,
      resource_url: null,
    },
    {
      title: 'Save working file and screenshot proof',
      instructions: 'Save your prompt/brief, export your best output, and capture a clear screenshot showing work completed.',
      category: 'portfolio',
      minutes: 10,
      resource_url: null,
    },
    {
      title: 'Identify niche businesses and opportunities',
      instructions: 'Find target businesses in your selected niche and note one concrete improvement opportunity you could pitch.',
      category: 'outbound',
      minutes: 20,
      resource_url: 'https://www.youtube.com/results?search_query=how+to+find+business+leads+on+instagram+for+freelancers',
    },
    {
      title: 'Update daily progress record',
      instructions: 'Log what you completed today, total time spent, and your next concrete execution step.',
      category: 'recording',
      minutes: 10,
      resource_url: null,
    },
    {
      title: 'Write one lesson and tomorrow’s improvement',
      instructions: 'Write one practical lesson from today’s work and one improvement to apply tomorrow.',
      category: 'recording',
      minutes: 10,
      resource_url: null,
    },
  ];

  return templates.map((t, index) => ({
    id: `44444444-4444-4444-${String(dayNumber).padStart(4, '0')}-${String(index + 1).padStart(12, '0')}`,
    challenge_day_id: dayId,
    track_id: trackId,
    title: t.title,
    instructions: t.instructions,
    category: t.category,
    estimated_minutes: t.minutes,
    resource_url: t.resource_url,
    points_value: 5,
    requires_screenshot: true,
    sort_order: index + 1,
    is_published: true,
  }));
}

export function getDemoSubmissions(): Record<string, TaskSubmission> {
  try {
    const raw = localStorage.getItem(DEMO_SUBMISSIONS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, TaskSubmission>) : {};
  } catch {
    return {};
  }
}

export function saveDemoSubmission(taskId: string, file: File): TaskSubmission {
  const all = getDemoSubmissions();
  const submission: TaskSubmission = {
    id: crypto.randomUUID(),
    task_id: taskId,
    user_id: DEMO_USER_ID,
    evidence_path: `${DEMO_USER_ID}/${taskId}/demo/${file.name}`,
    status: 'approved',
    submitted_at: new Date().toISOString(),
    reviewed_at: new Date().toISOString(),
    reviewed_by: null,
    review_note: 'Demo mode: recorded locally (+5 pts).',
  };
  all[taskId] = submission;
  try {
    localStorage.setItem(DEMO_SUBMISSIONS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage errors in dev
  }
  return submission;
}

export function getDemoStats(timezone = CHALLENGE_DEFAULTS.canonicalTimezone) {
  const subs = Object.values(getDemoSubmissions()).filter((s) => s.status === 'approved');
  const today = getDateStringInTimezone(timezone);
  const active = DEMO_CHALLENGE_DAYS.find((d) => d.scheduled_date === today);
  return {
    total_points: subs.length * 5,
    completed_tasks: subs.length,
    current_streak: subs.length > 0 ? 1 : 0,
    longest_streak: subs.length > 0 ? 1 : 0,
    canonical_today: today,
    active_day_number: active?.day_number ?? 1,
  };
}

export const DEMO_RESOURCES: Resource[] = [
  {
    id: '55555555-5555-4555-8555-555555555501',
    title: 'Choosing a niche for a freelance creative service',
    description: 'Learn how to select a focused, reachable business niche for your AI service.',
    track_id: null,
    topic: 'Client Acquisition',
    url: 'https://www.youtube.com/results?search_query=how+to+choose+a+niche+for+freelance+creative+services',
    resource_type: 'youtube_search',
    is_published: true,
    sort_order: 1,
  },
  {
    id: '55555555-5555-4555-8555-555555555502',
    title: 'Building a portfolio with sample projects',
    description: 'Structure spec samples and mini case studies that demonstrate business value.',
    track_id: null,
    topic: 'Portfolio',
    url: 'https://www.youtube.com/results?search_query=how+to+build+a+freelance+portfolio+with+spec+projects',
    resource_type: 'youtube_search',
    is_published: true,
    sort_order: 2,
  },
  {
    id: '55555555-5555-4555-8555-555555555503',
    title: 'Lovable website builder tutorial',
    description: 'Build responsive landing pages and web drafts rapidly with Lovable.',
    track_id: DEMO_TRACKS[0].id,
    topic: 'Website Builders',
    url: 'https://www.youtube.com/results?search_query=Lovable+AI+website+builder+full+tutorial',
    resource_type: 'youtube_search',
    is_published: true,
    sort_order: 10,
  },
  {
    id: '55555555-5555-4555-8555-555555555504',
    title: 'ElevenLabs Creative product photography',
    description: 'Generate commercial product scenes while preserving brand identity.',
    track_id: DEMO_TRACKS[1].id,
    topic: 'Image Generation',
    url: 'https://www.youtube.com/results?search_query=ElevenLabs+Creative+AI+product+photography+tutorial',
    resource_type: 'youtube_search',
    is_published: true,
    sort_order: 20,
  },
  {
    id: '55555555-5555-4555-8555-555555555505',
    title: 'Google Flow video generation',
    description: 'Create AI-generated video clips and camera sequences with Google Flow.',
    track_id: DEMO_TRACKS[2].id,
    topic: 'Video Generation',
    url: 'https://www.youtube.com/results?search_query=Google+Flow+AI+video+generation+tutorial',
    resource_type: 'youtube_search',
    is_published: true,
    sort_order: 30,
  },
];

export function getDemoNotificationPref() {
  try {
    const raw = localStorage.getItem(DEMO_NOTIF_KEY);
    return raw ? (JSON.parse(raw) as { push_enabled: boolean; timezone: string }) : null;
  } catch {
    return null;
  }
}

export function saveDemoNotificationPref(push_enabled: boolean, timezone: string) {
  try {
    localStorage.setItem(DEMO_NOTIF_KEY, JSON.stringify({ push_enabled, timezone }));
  } catch {
    // Ignore storage errors in dev
  }
}
