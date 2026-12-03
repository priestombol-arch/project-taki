export type TrackSlug =
  | 'ai-website-creation'
  | 'ai-product-photography'
  | 'ai-video-creation';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export type DailyTimeCommitment =
  | 'under_1h'
  | '1_to_2h'
  | '2_to_3h'
  | '3h_plus';

export type TaskCategory =
  | 'learning'
  | 'portfolio'
  | 'outbound'
  | 'practice'
  | 'execution'
  | 'recording';

export type SubmissionStatus = 'pending' | 'approved' | 'rejected';

export type DayState =
  | 'upcoming'
  | 'preview'
  | 'active'
  | 'completed'
  | 'past_incomplete';

export type EvidencePolicy = 'auto_accept' | 'admin_review';
export type StreakRule = 'at_least_one_task' | 'all_daily_tasks';

export interface ChallengeConfig {
  id: number;
  start_date: string;
  total_days: number;
  canonical_timezone: string;
  evidence_policy: EvidencePolicy;
  streak_rule: StreakRule;
  allow_track_change: boolean;
  points_per_task: number;
}

export interface Track {
  id: string;
  slug: TrackSlug;
  name: string;
  description: string;
  is_active: boolean;
}

export interface Profile {
  id: string;
  first_name: string;
  username: string;
  selected_track_id: string;
  skill_level: SkillLevel;
  daily_time_commitment: DailyTimeCommitment;
  avatar_path: string | null;
  public_share_token: string;
  created_at: string;
  updated_at: string;
  track?: Track;
}

export interface ChallengeDay {
  id: string;
  day_number: number;
  scheduled_date: string;
  title: string;
  overview: string;
  phase: string;
  is_published: boolean;
}

export interface Task {
  id: string;
  challenge_day_id: string;
  track_id: string | null;
  title: string;
  instructions: string;
  category: TaskCategory;
  estimated_minutes: number | null;
  resource_url: string | null;
  points_value: number;
  requires_screenshot: boolean;
  sort_order: number;
  is_published: boolean;
}

export interface TaskSubmission {
  id: string;
  task_id: string;
  user_id: string;
  evidence_path: string;
  status: SubmissionStatus;
  submitted_at: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
  review_note: string | null;
}

export interface TaskWithSubmission extends Task {
  submission?: TaskSubmission | null;
}

export interface PointLedgerEntry {
  id: string;
  user_id: string;
  task_id: string;
  submission_id: string;
  points: number;
  created_at: string;
}

export interface LeaderboardEntry {
  rank: number;
  user_id: string;
  username: string;
  first_name: string;
  avatar_path: string | null;
  track_slug: TrackSlug;
  track_name: string;
  total_points: number;
  completed_tasks: number;
  last_award_at: string | null;
}

export interface ParticipantStats {
  total_points: number;
  completed_tasks: number;
  current_streak: number;
  longest_streak: number;
  canonical_today: string;
  active_day_number: number | null;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  track_id: string | null;
  topic: string;
  url: string;
  resource_type: string;
  is_published: boolean;
  sort_order: number;
}

export interface NotificationPreference {
  user_id: string;
  push_enabled: boolean;
  timezone: string;
  reminder_slots: string[];
  created_at: string;
  updated_at: string;
}

export interface AdminSubmissionItem extends TaskSubmission {
  task?: {
    id: string;
    title: string;
    instructions: string;
    category: TaskCategory;
    challenge_day_id: string;
  };
  profile?: {
    id: string;
    first_name: string;
    username: string;
  };
}
