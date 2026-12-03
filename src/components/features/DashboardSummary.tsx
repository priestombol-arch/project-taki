import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  CheckCircle2,
  Clock,
  Flame,
  TrendingUp,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { StatCard } from '@/components/ui/StatCard';
import { formatScheduledDate } from '@/lib/dates';
import type { ChallengeDay, ParticipantStats, Profile } from '@/lib/types';

interface DashboardSummaryProps {
  profile: Profile;
  day: ChallengeDay | null;
  isPreview: boolean;
  todayCompletedCount: number;
  todayTotalCount: number;
  todayEstimatedMinutes: number;
  stats: ParticipantStats | null;
  onContinueMission?: () => void;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardSummary({
  profile,
  day,
  isPreview,
  todayCompletedCount,
  todayTotalCount,
  todayEstimatedMinutes,
  stats,
  onContinueMission,
}: DashboardSummaryProps) {
  const currentDayNum = day?.day_number ?? stats?.active_day_number ?? 1;
  const totalDays = 30;
  const daysRemaining = Math.max(0, totalDays - currentDayNum);
  const overallDayPct = Math.round((currentDayNum / totalDays) * 100);
  const challengeCompletionPct = Math.min(
    100,
    Math.round(((stats?.completed_tasks ?? 0) / (totalDays * 7)) * 100)
  );

  const formattedToday = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  return (
    <div className="space-y-6">
      {/* 5.1 Compact Dashboard Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight truncate">
            {getGreeting()}, {profile.first_name}.
          </h1>
          <p className="text-sm text-text-secondary mt-0.5">
            Day {String(currentDayNum).padStart(2, '0')} of {totalDays} · {formattedToday} · Keep building.
          </p>
        </div>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            to="/settings"
            aria-label="Notification preferences"
            className="h-10 w-10 rounded-control bg-bg-secondary border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-border-glass transition-colors"
          >
            <Bell className="h-4 w-4" />
          </Link>
          <Link
            to="/profile"
            aria-label="Open participant profile"
            className="rounded-full hover:opacity-90 transition-opacity"
          >
            <Avatar name={profile.first_name} avatarPath={profile.avatar_path} size="md" />
          </Link>
        </div>
      </div>

      {/* 5.2 Challenge Progress Section */}
      <Card className="p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-blue tabular-nums">
              DAY {String(currentDayNum).padStart(2, '0')} / {totalDays}
            </span>
            <span className="text-xs text-text-secondary">
              You&apos;re building momentum.
            </span>
          </div>
          <span className="text-xs font-medium text-text-muted tabular-nums">
            {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'} remaining · {overallDayPct}% window
          </span>
        </div>
        <ProgressBar value={currentDayNum} max={totalDays} showPercent={false} />
      </Card>

      {/* 5.3 Today's Mission (Hero Execution Card) */}
      <Card variant="mission" className="p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">Today&apos;s Mission</Badge>
              {day && (
                <Badge tone={isPreview ? 'purple' : 'success'}>
                  {isPreview
                    ? `Day ${day.day_number} Preview (${formatScheduledDate(day.scheduled_date)})`
                    : `Day ${day.day_number} • Active`}
                </Badge>
              )}
              {todayEstimatedMinutes > 0 && (
                <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                  <Clock className="h-3.5 w-3.5 text-text-muted" />
                  ~{todayEstimatedMinutes} min
                </span>
              )}
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-text-primary tracking-tight">
                {day?.title ?? 'Daily Execution'}
              </h2>
              {day?.overview && (
                <p className="text-sm text-text-secondary mt-1 max-w-2xl leading-relaxed">
                  {day.overview}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              {onContinueMission ? (
                <Button size="lg" variant="primary" onClick={onContinueMission}>
                  Continue Mission
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Link to="/tasks">
                  <Button size="lg" variant="primary">
                    Continue Mission
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
              <span className="text-xs font-medium text-text-secondary tabular-nums">
                {todayCompletedCount} of {todayTotalCount} tasks completed today
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 md:flex-col md:items-end md:justify-center shrink-0">
            <ProgressRing
              value={todayCompletedCount}
              max={Math.max(1, todayTotalCount)}
              size={72}
              strokeWidth={6}
              label="Today's mission progress"
            />
          </div>
        </div>
      </Card>

      {/* 5.5 Productivity Statistics — 4 compact, equal-height StatCards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
        <StatCard
          label="Total Points"
          value={stats?.total_points ?? 0}
          helper="5 pts per task"
          tone="purple"
          icon={<Award className="h-4 w-4" />}
        />
        <StatCard
          label="Current Streak"
          value={`${stats?.current_streak ?? 0}d`}
          helper={`Best: ${stats?.longest_streak ?? 0}d`}
          tone="purple"
          icon={<Flame className="h-4 w-4" />}
        />
        <StatCard
          label="Tasks Done"
          value={stats?.completed_tasks ?? 0}
          helper={`${todayCompletedCount}/${todayTotalCount} today`}
          tone="success"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <StatCard
          label="Challenge"
          value={`${challengeCompletionPct}%`}
          helper={`Day ${currentDayNum} of ${totalDays}`}
          tone="blue"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>
    </div>
  );
}
