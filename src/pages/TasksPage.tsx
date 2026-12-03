import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Hammer, Send } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Tabs } from '@/components/ui/Tabs';
import { TaskListSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { TaskCard, getTaskGroup, type TaskGroupKey } from '@/components/features/TaskCard';
import { useTasks } from '@/hooks/useTasks';
import { useProfile } from '@/hooks/useProfile';
import { useStreak } from '@/hooks/useStreak';
import { formatScheduledDate } from '@/lib/dates';
import type { TaskWithSubmission } from '@/lib/types';

type FilterTab = 'all' | TaskGroupKey;

const GROUPS: Array<{
  key: TaskGroupKey;
  title: string;
  subtitle: string;
  icon: typeof BookOpen;
}> = [
  {
    key: 'learn',
    title: 'LEARN',
    subtitle: 'Understand tools, techniques, and conversion principles.',
    icon: BookOpen,
  },
  {
    key: 'execute',
    title: 'EXECUTE',
    subtitle: 'Build deliverables, quality-check outputs, and document proof.',
    icon: Hammer,
  },
  {
    key: 'acquire',
    title: 'ACQUIRE CLIENTS',
    subtitle: 'Research prospects, send personalised outreach, and follow up.',
    icon: Send,
  },
];

export function TasksPage() {
  const { config } = useProfile();
  const { day, tasks, isEligible, loading, error, refreshTasks, submitEvidence } = useTasks();
  const { refreshStats } = useStreak();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const completedCount = tasks.filter((t) => t.submission?.status === 'approved').length;

  const grouped = {
    learn: tasks.filter((t) => getTaskGroup(t.category).key === 'learn'),
    execute: tasks.filter((t) => getTaskGroup(t.category).key === 'execute'),
    acquire: tasks.filter((t) => getTaskGroup(t.category).key === 'acquire'),
  };

  const handleUpload = async (task: TaskWithSubmission, file: File) => {
    await submitEvidence(task, file);
    await refreshStats();
  };

  const visibleGroups =
    activeTab === 'all' ? GROUPS : GROUPS.filter((g) => g.key === activeTab);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </Link>
          <Link
            to="/roadmap"
            className="text-xs font-medium text-accent-blue hover:underline"
          >
            Switch day in My Track →
          </Link>
        </div>

        {/* Mission Summary Bar */}
        <Card variant="mission" className="p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="blue">Daily Tasks</Badge>
                {day && (
                  <Badge tone={isEligible ? 'success' : 'purple'}>
                    Day {day.day_number} · {formatScheduledDate(day.scheduled_date)}
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight">
                {day?.title ?? 'Today’s Tasks'}
              </h1>
              {day && (
                <p className="text-sm text-text-secondary max-w-2xl">{day.overview}</p>
              )}
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-xs text-text-secondary">Completed</p>
                <p className="text-lg font-semibold text-text-primary tabular-nums">
                  {completedCount} / {tasks.length}
                </p>
              </div>
              <ProgressRing
                value={completedCount}
                max={Math.max(1, tasks.length)}
                size={60}
                strokeWidth={5}
              />
            </div>
          </div>
        </Card>

        <Tabs<FilterTab>
          value={activeTab}
          onChange={setActiveTab}
          options={[
            { value: 'all', label: 'All Tasks', count: tasks.length },
            { value: 'learn', label: 'Learn', count: grouped.learn.length },
            { value: 'execute', label: 'Execute', count: grouped.execute.length },
            { value: 'acquire', label: 'Acquire Clients', count: grouped.acquire.length },
          ]}
        />

        {loading ? (
          <TaskListSkeleton count={5} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void refreshTasks()} />
        ) : tasks.length === 0 ? (
          <EmptyState
            title="No tasks for today"
            description="Select an active day in My Track or check back once the challenge schedule begins."
          />
        ) : (
          <div className="space-y-6">
            {visibleGroups.map((group) => {
              const items = grouped[group.key];
              if (items.length === 0) return null;
              const Icon = group.icon;

              return (
                <section key={group.key} className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-accent-blue" />
                      <h2 className="text-sm font-semibold tracking-wider text-text-primary">
                        {group.title}
                      </h2>
                      <span className="text-xs text-text-muted hidden sm:inline">
                        — {group.subtitle}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-text-secondary tabular-nums">
                      {items.filter((i) => i.submission?.status === 'approved').length}/{items.length}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {items.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        isEligible={isEligible}
                        evidencePolicy={config.evidence_policy}
                        onUpload={handleUpload}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
