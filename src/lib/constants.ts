import type { DailyTimeCommitment, EvidencePolicy, SkillLevel, StreakRule } from './types';

export const CHALLENGE_DEFAULTS = {
  startDate: import.meta.env.VITE_CHALLENGE_START_DATE || '2026-12-02',
  endDate: '2026-12-31',
  totalDays: 30,
  canonicalTimezone: import.meta.env.VITE_CHALLENGE_TIMEZONE || 'Europe/London',
  pointsPerTask: 5,
  evidencePolicy: (import.meta.env.VITE_EVIDENCE_POLICY || 'auto_accept') as EvidencePolicy,
  streakRule: (import.meta.env.VITE_STREAK_RULE || 'at_least_one_task') as StreakRule,
} as const;

export const EVIDENCE_UPLOAD_LIMITS = {
  maxBytes: 10 * 1024 * 1024, // 10 MB
  acceptedMimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'] as const,
  acceptedExtensionsLabel: 'PNG, JPG, WebP, or GIF (max 10 MB)',
};

export const AVATAR_UPLOAD_LIMITS = {
  maxBytes: 5 * 1024 * 1024, // 5 MB
  acceptedMimeTypes: ['image/png', 'image/jpeg', 'image/webp'] as const,
  acceptedExtensionsLabel: 'PNG, JPG, or WebP (max 5 MB)',
};

export const SKILL_LEVEL_OPTIONS: { value: SkillLevel; label: string; description: string }[] = [
  {
    value: 'beginner',
    label: 'Beginner',
    description: 'New to AI tools or building client-ready services.',
  },
  {
    value: 'intermediate',
    label: 'Intermediate',
    description: 'Have tested AI tools and want structure to ship & pitch.',
  },
  {
    value: 'advanced',
    label: 'Advanced',
    description: 'Comfortable producing work; focused on consistency & outreach.',
  },
];

export const DAILY_TIME_OPTIONS: { value: DailyTimeCommitment; label: string; hint: string }[] = [
  { value: 'under_1h', label: 'Under 1 hour', hint: 'Focused sprints on core tasks' },
  { value: '1_to_2h', label: '1–2 hours (Recommended)', hint: 'Target challenge commitment' },
  { value: '2_to_3h', label: '2–3 hours', hint: 'Extra portfolio & outreach reps' },
  { value: '3h_plus', label: '3+ hours', hint: 'Full execution & prospecting push' },
];

export const CATEGORY_LABELS: Record<string, string> = {
  learning: 'Learning',
  portfolio: 'Portfolio',
  outbound: 'Outbound',
  practice: 'Practice',
  execution: 'Execution',
  recording: 'Recording',
};
