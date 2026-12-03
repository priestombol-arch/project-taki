import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Eye, Lock, PlayCircle } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatScheduledDate } from '@/lib/dates';
import type { ChallengeDay, DayState } from '@/lib/types';

interface DayCardProps {
  day: ChallengeDay;
  state: DayState;
  completedCount?: number;
  totalCount?: number;
}

const stateMeta: Record<
  DayState,
  {
    label: string;
    tone: 'neutral' | 'purple' | 'blue' | 'success' | 'warning';
    icon: typeof PlayCircle;
  }
> = {
  active: { label: 'Current', tone: 'blue', icon: PlayCircle },
  completed: { label: 'Completed', tone: 'success', icon: CheckCircle2 },
  past_incomplete: { label: 'Open', tone: 'warning', icon: Clock },
  preview: { label: 'Preview', tone: 'purple', icon: Eye },
  upcoming: { label: 'Upcoming', tone: 'neutral', icon: Lock },
};

export function DayCard({ day, state, completedCount = 0, totalCount = 0 }: DayCardProps) {
  const meta = stateMeta[state];
  const Icon = meta.icon;
  const isLocked = state === 'upcoming';
  const isActive = state === 'active';

  const content = (
    <div
      className={`h-full rounded-card p-4 border transition-colors duration-150 flex flex-col justify-between gap-3 ${
        isActive
          ? 'mission-surface border-accent-blue/45'
          : state === 'completed'
          ? 'surface-card border-status-success/30'
          : isLocked
          ? 'bg-bg-secondary/50 border-border-subtle opacity-60'
          : 'surface-card hover:border-border-glass'
      }`}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-medium text-text-muted tabular-nums">
            Day {String(day.day_number).padStart(2, '0')} · {formatScheduledDate(day.scheduled_date)}
          </span>
          <Badge tone={meta.tone}>
            <Icon className="h-3 w-3" />
            {meta.label}
          </Badge>
        </div>

        <h3 className="text-base font-semibold text-text-primary leading-snug line-clamp-2">
          {day.title}
        </h3>
        <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
          {day.overview}
        </p>
      </div>

      <div className="space-y-2 pt-2 border-t border-border-subtle">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-muted truncate">{day.phase}</span>
          {totalCount > 0 && (
            <span className="font-medium text-text-primary tabular-nums shrink-0">
              {completedCount}/{totalCount}
            </span>
          )}
        </div>
        {totalCount > 0 && (
          <ProgressBar value={completedCount} max={totalCount} showPercent={false} />
        )}
      </div>
    </div>
  );

  if (isLocked) {
    return <div aria-disabled="true">{content}</div>;
  }

  return (
    <Link to={`/roadmap/${day.day_number}`} className="block h-full rounded-card">
      {content}
    </Link>
  );
}
