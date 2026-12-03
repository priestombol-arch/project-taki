import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Compass,
  Globe,
  Trophy,
  Video,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { DashboardSummary } from '@/components/features/DashboardSummary';
import { TaskCard } from '@/components/features/TaskCard';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DashboardSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useTasks } from '@/hooks/useTasks';
import { useStreak } from '@/hooks/useStreak';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import type { TaskWithSubmission, TrackSlug } from '@/lib/types';

function TrackIcon({ slug }: { slug?: TrackSlug }) {
  if (slug === 'ai-product-photography') return <Camera className="h-5 w-5 text-accent-violet" />;
  if (slug === 'ai-video-creation') return <Video className="h-5 w-5 text-accent-blue" />;
  return <Globe className="h-5 w-5 text-accent-blue" />;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { profile, config } = useProfile();
  const { day, tasks, isEligible, loading, error, refreshTasks, submitEvidence } = useTasks();
  const { stats, refreshStats } = useStreak();
  const { entries: leaderboardEntries } = useLeaderboard(20);

  const approvedTasks = tasks.filter((t) => t.submission?.status === 'approved');
  const totalMinutes = tasks.reduce((sum, t) => sum + (t.estimated_minutes ?? 0), 0);
  const previewTasks = tasks.slice(0, 4);
  const topThree = leaderboardEntries.slice(0, 3);
  const myRank = leaderboardEntries.find((e) => e.user_id === user?.id);

  const handleUpload = async (task: TaskWithSubmission, file: File) => {
    await submitEvidence(task, file);
    await refreshStats();
  };

  return (
    <AppShell>
      {loading ? (
        <DashboardSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={() => void refreshTasks()} />
      ) : (
        <div className="space-y-8">
          {profile && (
            <DashboardSummary
              profile={profile}
              day={day}
              isPreview={!isEligible}
              todayCompletedCount={approvedTasks.length}
              todayTotalCount={tasks.length}
              todayEstimatedMinutes={totalMinutes}
              stats={stats}
              onContinueMission={() => navigate('/tasks')}
            />
          )}

          {/* 5.4 Task Overview */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-text-primary">
                  Today&apos;s Tasks
                </h2>
                <p className="text-xs text-text-secondary">
                  Complete tasks and upload screenshot proof directly below to earn points.
                </p>
              </div>
              <Link
                to="/tasks"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-blue hover:underline self-start sm:self-auto"
              >
                View all tasks ({tasks.length})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {tasks.length === 0 ? (
              <EmptyState
                title="No tasks scheduled yet"
                description="Your daily roadmap tasks will appear here once seeded."
              />
            ) : (
              <div className="space-y-2.5">
                {previewTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isEligible={isEligible}
                    evidencePolicy={config.evidence_policy}
                    onUpload={handleUpload}
                    compact
                  />
                ))}
              </div>
            )}
          </section>

          {/* 5.6 Track Overview + 5.7 Leaderboard Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Track Overview */}
            <Card className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-10 w-10 rounded-control bg-bg-elevated border border-border-glass flex items-center justify-center">
                      <TrackIcon slug={profile?.track?.slug} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-text-muted uppercase tracking-wider">
                        Selected Track
                      </p>
                      <h3 className="text-base font-semibold text-text-primary">
                        {profile?.track?.name ?? 'AI Skill Track'}
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-accent-blue tabular-nums">
                    Day {day?.day_number ?? 1}/30
                  </span>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed">
                  {profile?.track?.description}
                </p>

                <ProgressBar
                  value={day?.day_number ?? 1}
                  max={30}
                  label={day?.phase ? `Current phase: ${day.phase}` : 'Roadmap progress'}
                />
              </div>

              <div className="pt-1">
                <Link to="/roadmap">
                  <Button variant="secondary" size="sm">
                    <Compass className="h-4 w-4 text-accent-blue" />
                    Continue Learning
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Leaderboard Preview */}
            <Card className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-accent-violet" />
                    <h3 className="text-base font-semibold text-text-primary">
                      Leaderboard Snapshot
                    </h3>
                  </div>
                  {myRank && (
                    <span className="text-xs font-medium text-accent-violet tabular-nums">
                      Your rank: #{myRank.rank}
                    </span>
                  )}
                </div>

                {topThree.length === 0 ? (
                  <p className="text-sm text-text-secondary py-4">
                    Complete your first task to appear on the challenge leaderboard.
                  </p>
                ) : (
                  <div className="divide-y divide-border-subtle">
                    {topThree.map((entry) => {
                      const isMe = entry.user_id === user?.id;
                      return (
                        <div
                          key={entry.user_id}
                          className={`py-2.5 flex items-center justify-between gap-3 ${
                            isMe ? 'text-accent-blue' : ''
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-xs font-semibold text-text-muted w-5 tabular-nums">
                              #{entry.rank}
                            </span>
                            <Avatar
                              name={entry.first_name}
                              avatarPath={entry.avatar_path}
                              size="xs"
                            />
                            <span className="text-sm font-medium text-text-primary truncate">
                              {entry.first_name}
                              {isMe ? ' (You)' : ''}
                            </span>
                          </div>
                          <span className="text-sm font-semibold text-accent-violet tabular-nums">
                            {entry.total_points} pts
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-1">
                <Link to="/leaderboard">
                  <Button variant="secondary" size="sm">
                    View Leaderboard
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* 5.8 Concise Execution Reminder */}
          <div className="rounded-card border border-border-subtle bg-bg-secondary/60 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-text-secondary">
            <span>
              Execution beats passive watching: finish one deliverable and send real outreach every
              day.
            </span>
            <Link to="/progress" className="font-medium text-accent-blue hover:underline shrink-0">
              Review consistency →
            </Link>
          </div>
        </div>
      )}
    </AppShell>
  );
}
