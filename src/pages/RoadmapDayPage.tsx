import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Eye } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { TaskCard } from '@/components/features/TaskCard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { TaskListSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTasks } from '@/hooks/useTasks';
import { useProfile } from '@/hooks/useProfile';
import { useStreak } from '@/hooks/useStreak';
import { formatScheduledDate } from '@/lib/dates';
import type { TaskWithSubmission } from '@/lib/types';

export function RoadmapDayPage() {
  const { dayNumber } = useParams();
  const parsedDay = Number(dayNumber);
  const { config } = useProfile();
  const { day, tasks, isEligible, loading, error, refreshTasks, submitEvidence } = useTasks(
    Number.isFinite(parsedDay) ? parsedDay : undefined
  );
  const { refreshStats } = useStreak();

  const completedCount = tasks.filter((t) => t.submission?.status === 'approved').length;

  const handleUpload = async (task: TaskWithSubmission, file: File) => {
    await submitEvidence(task, file);
    await refreshStats();
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <Link
          to="/roadmap"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to My Track
        </Link>

        {loading ? (
          <TaskListSkeleton count={5} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void refreshTasks()} />
        ) : !day ? (
          <EmptyState
            title="Challenge day not found"
            description="Return to My Track to select a valid day between 1 and 30."
          />
        ) : (
          <>
            <Card variant="mission" className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="purple">{day.phase}</Badge>
                    <Badge tone={isEligible ? 'success' : 'blue'}>
                      {isEligible
                        ? `Active · ${formatScheduledDate(day.scheduled_date)}`
                        : `Preview · Opens ${formatScheduledDate(day.scheduled_date)}`}
                    </Badge>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight">
                    Day {day.day_number}: {day.title}
                  </h1>
                  <p className="text-sm text-text-secondary max-w-2xl">{day.overview}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <p className="text-xs text-text-secondary">Tasks</p>
                    <p className="text-base font-semibold text-text-primary tabular-nums">
                      {completedCount}/{tasks.length}
                    </p>
                  </div>
                  <ProgressRing
                    value={completedCount}
                    max={Math.max(1, tasks.length)}
                    size={56}
                    strokeWidth={5}
                  />
                </div>
              </div>
            </Card>

            {!isEligible && (
              <div className="rounded-card border border-accent-purple/30 bg-accent-purple/10 p-4 text-xs text-text-primary flex items-center gap-2.5">
                <Eye className="h-4 w-4 text-accent-violet shrink-0" />
                <p>
                  Preview mode: review the deliverables ahead of time. Evidence submission unlocks on{' '}
                  <strong>{formatScheduledDate(day.scheduled_date)}</strong>.
                </p>
              </div>
            )}

            <div className="space-y-2.5">
              {tasks.map((task, idx) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isEligible={isEligible}
                  evidencePolicy={config.evidence_policy}
                  onUpload={handleUpload}
                  defaultExpanded={idx === 0}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
