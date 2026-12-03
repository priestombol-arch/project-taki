import { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, ShieldCheck, TrendingUp } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/ui/StatCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DashboardSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useStreak } from '@/hooks/useStreak';
import { useChallengeDayState } from '@/hooks/useChallengeDayState';
import { getDemoSubmissions } from '@/lib/demoAuth';
import { supabase } from '@/lib/supabase';

const WEEKS = [
  { label: 'Week 1', minDay: 1, maxDay: 7 },
  { label: 'Week 2', minDay: 8, maxDay: 14 },
  { label: 'Week 3', minDay: 15, maxDay: 21 },
  { label: 'Week 4', minDay: 22, maxDay: 30 },
];

export function ProgressPage() {
  const { user, isDemoSession } = useAuth();
  const { profile } = useProfile();
  const { stats, loading: statsLoading, error: statsError, refreshStats } = useStreak();
  const { days, loading: daysLoading } = useChallengeDayState();

  const [approvedByDay, setApprovedByDay] = useState<Record<number, number>>({});
  const [totalTasksCount, setTotalTasksCount] = useState<number>(210);
  const [loadingActivity, setLoadingActivity] = useState(true);

  useEffect(() => {
    const client = supabase;
    if (!user || !profile) {
      setLoadingActivity(false);
      return;
    }

    const loadDemoActivity = () => {
      const subs = getDemoSubmissions();
      const map: Record<number, number> = {};
      for (const s of Object.values(subs)) {
        if (s.status !== 'approved') continue;
        // Demo task IDs encode dayNumber in the 3rd UUID group: 44444444-4444-4444-0002-...
        const match = s.task_id.match(/^44444444-4444-4444-(\d{4})-/);
        const dayNum = match ? Number(match[1]) : 1;
        map[dayNum] = (map[dayNum] ?? 0) + 1;
      }
      setApprovedByDay(map);
      setTotalTasksCount(days.length > 0 ? days.length * 7 : 210);
      setLoadingActivity(false);
    };

    if (!client) {
      if (isDemoSession) loadDemoActivity();
      else setLoadingActivity(false);
      return;
    }

    const loadDbActivity = async () => {
      setLoadingActivity(true);
      const [tasksRes, subsRes] = await Promise.all([
        client
          .from('tasks')
          .select('id, challenge_day_id')
          .eq('is_published', true)
          .or(`track_id.is.null,track_id.eq.${profile.selected_track_id}`),
        client
          .from('task_submissions')
          .select('task_id, status')
          .eq('user_id', user.id)
          .eq('status', 'approved'),
      ]);

      if (tasksRes.error || subsRes.error || (tasksRes.data ?? []).length === 0) {
        if (isDemoSession) loadDemoActivity();
        else setLoadingActivity(false);
        return;
      }

      const dayIdToNumber = new Map(days.map((d) => [d.id, d.day_number]));
      const taskToDayNumber = new Map<string, number>();
      for (const t of tasksRes.data ?? []) {
        const dNum = dayIdToNumber.get(t.challenge_day_id);
        if (dNum !== undefined) taskToDayNumber.set(t.id, dNum);
      }

      const map: Record<number, number> = {};
      for (const s of subsRes.data ?? []) {
        const dNum = taskToDayNumber.get(s.task_id);
        if (dNum !== undefined) {
          map[dNum] = (map[dNum] ?? 0) + 1;
        }
      }

      setApprovedByDay(map);
      setTotalTasksCount((tasksRes.data ?? []).length || 210);
      setLoadingActivity(false);
    };

    void loadDbActivity();
  }, [user, profile, isDemoSession, days]);

  const weeklyTotals = useMemo(
    () =>
      WEEKS.map((w) => {
        let count = 0;
        for (let d = w.minDay; d <= w.maxDay; d++) {
          count += approvedByDay[d] ?? 0;
        }
        const possible = (w.maxDay - w.minDay + 1) * 7;
        return { ...w, count, possible };
      }),
    [approvedByDay]
  );

  const maxWeeklyCount = Math.max(1, ...weeklyTotals.map((w) => w.count));
  const completedTasks = stats?.completed_tasks ?? 0;
  const overallPct = Math.min(100, Math.round((completedTasks / Math.max(1, totalTasksCount)) * 100));
  const activeDaysCount = Object.values(approvedByDay).filter((c) => c > 0).length;

  const milestones = [
    {
      title: 'First Proof Submitted',
      description: 'Complete and confirm your first execution task.',
      achieved: completedTasks >= 1,
    },
    {
      title: 'First Full Day',
      description: 'Complete at least 7 tasks in a single challenge day.',
      achieved: Object.values(approvedByDay).some((c) => c >= 7),
    },
    {
      title: '5-Day Consistency Streak',
      description: 'Maintain confirmed execution across 5 consecutive days.',
      achieved: (stats?.longest_streak ?? 0) >= 5,
    },
    {
      title: '100 Confirmed Points',
      description: 'Reach 100 points from verified daily deliverables.',
      achieved: (stats?.total_points ?? 0) >= 100,
    },
  ];

  const isLoading = statsLoading || daysLoading || loadingActivity;

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight">
            My Progress
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Live consistency, points, weekly output, and milestones calculated from your confirmed
            submissions.
          </p>
        </div>

        {isLoading ? (
          <DashboardSkeleton />
        ) : statsError ? (
          <ErrorState message={statsError} onRetry={() => void refreshStats()} />
        ) : (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
              <StatCard
                label="Overall Completion"
                value={`${overallPct}%`}
                helper={`${completedTasks} / ${totalTasksCount} tasks`}
                tone="blue"
                icon={<TrendingUp className="h-4 w-4" />}
              />
              <StatCard
                label="Points Earned"
                value={stats?.total_points ?? 0}
                helper="5 pts per confirmed task"
                tone="purple"
                icon={<Award className="h-4 w-4" />}
              />
              <StatCard
                label="Current Streak"
                value={`${stats?.current_streak ?? 0}d`}
                helper={`Longest: ${stats?.longest_streak ?? 0}d`}
                tone="purple"
                icon={<Flame className="h-4 w-4" />}
              />
              <StatCard
                label="Active Days"
                value={`${activeDaysCount}/30`}
                helper="Days with confirmed proof"
                tone="success"
                icon={<CheckCircle2 className="h-4 w-4" />}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Weekly Activity Chart */}
              <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-text-primary">Weekly Activity</h2>
                    <p className="text-xs text-text-secondary">
                      Confirmed tasks completed per week
                    </p>
                  </div>
                  <Badge tone="blue">Live Data</Badge>
                </div>

                <div className="grid grid-cols-4 gap-3 pt-2 items-end h-44">
                  {weeklyTotals.map((week) => {
                    const barHeightPct =
                      week.count === 0 ? 6 : Math.max(12, Math.round((week.count / maxWeeklyCount) * 100));
                    return (
                      <div key={week.label} className="flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-xs font-semibold text-text-primary tabular-nums">
                          {week.count}
                        </span>
                        <div className="w-full max-w-[44px] flex-1 flex items-end bg-bg-primary rounded-control p-1 border border-border-subtle">
                          <div
                            className="w-full rounded-control gradient-progress transition-all duration-500"
                            style={{ height: `${barHeightPct}%` }}
                          />
                        </div>
                        <span className="text-xs text-text-secondary">{week.label}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* 30-Day Consistency Heatmap */}
              <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-text-primary">
                      30-Day Consistency
                    </h2>
                    <p className="text-xs text-text-secondary">
                      Daily confirmed task intensity (Days 1–30)
                    </p>
                  </div>
                  <span className="text-xs text-text-muted tabular-nums">
                    {activeDaysCount} active
                  </span>
                </div>

                <div className="grid grid-cols-6 sm:grid-cols-10 gap-2 pt-1">
                  {Array.from({ length: 30 }, (_, idx) => idx + 1).map((dayNum) => {
                    const count = approvedByDay[dayNum] ?? 0;
                    const cellTone =
                      count >= 6
                        ? 'bg-status-success border-status-success/60 text-bg-primary'
                        : count >= 3
                        ? 'bg-accent-blue/70 border-accent-blue text-white'
                        : count >= 1
                        ? 'bg-accent-purple/40 border-accent-purple/60 text-white'
                        : 'bg-bg-primary border-border-subtle text-text-muted';
                    return (
                      <div
                        key={dayNum}
                        title={`Day ${dayNum}: ${count} confirmed tasks`}
                        className={`h-9 rounded-control border flex items-center justify-center text-xs font-medium tabular-nums ${cellTone}`}
                      >
                        {dayNum}
                      </div>
                    );
                  })}
                </div>

                <ProgressBar
                  value={completedTasks}
                  max={totalTasksCount}
                  label="Total challenge execution"
                />
              </Card>
            </div>

            {/* Milestones Achieved */}
            <Card className="p-5 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent-violet" />
                <h2 className="text-base font-semibold text-text-primary">
                  Milestones Achieved
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {milestones.map((m) => (
                  <div
                    key={m.title}
                    className={`rounded-control border p-3.5 space-y-1.5 ${
                      m.achieved
                        ? 'bg-accent-purple/10 border-accent-purple/35'
                        : 'bg-bg-primary/60 border-border-subtle opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-text-primary">{m.title}</span>
                      <Badge tone={m.achieved ? 'success' : 'neutral'}>
                        {m.achieved ? 'Unlocked' : 'Locked'}
                      </Badge>
                    </div>
                    <p className="text-xs text-text-secondary">{m.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
