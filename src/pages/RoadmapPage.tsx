import { useEffect, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { DayCard } from '@/components/features/DayCard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tabs } from '@/components/ui/Tabs';
import { GridSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { useChallengeDayState } from '@/hooks/useChallengeDayState';
import { useProfile } from '@/hooks/useProfile';
import { useAuth } from '@/hooks/useAuth';
import { computeDayState } from '@/lib/dates';
import { getDemoSubmissions } from '@/lib/demoAuth';
import { supabase } from '@/lib/supabase';
import type { ChallengeDay } from '@/lib/types';

interface DayProgressCount {
  total: number;
  approved: number;
}

type WeekFilter = 'all' | 'w1' | 'w2' | 'w3' | 'w4';

const WEEKLY_SECTIONS: Array<{
  key: Exclude<WeekFilter, 'all'>;
  title: string;
  minDay: number;
  maxDay: number;
}> = [
  { key: 'w1', title: 'Week 1: Foundation and Setup', minDay: 1, maxDay: 7 },
  { key: 'w2', title: 'Week 2: Skill Development and Execution', minDay: 8, maxDay: 14 },
  { key: 'w3', title: 'Week 3: Portfolio and Client Acquisition', minDay: 15, maxDay: 21 },
  { key: 'w4', title: 'Week 4: Sales, Delivery and Growth', minDay: 22, maxDay: 30 },
];

export function RoadmapPage() {
  const { user, isDemoSession } = useAuth();
  const { profile } = useProfile();
  const { days, canonicalToday, activeDay, loading, error, refreshDays } = useChallengeDayState();
  const [countsByDay, setCountsByDay] = useState<Record<string, DayProgressCount>>({});
  const [weekFilter, setWeekFilter] = useState<WeekFilter>('all');

  useEffect(() => {
    const client = supabase;
    if (!user || !profile) return;

    const applyDemoCounts = () => {
      const demoSubs = getDemoSubmissions();
      const map: Record<string, DayProgressCount> = {};
      for (const d of days) {
        let approved = 0;
        for (let idx = 1; idx <= 7; idx++) {
          const taskId = `44444444-4444-4444-${String(d.day_number).padStart(4, '0')}-${String(idx).padStart(12, '0')}`;
          if (demoSubs[taskId]?.status === 'approved') approved += 1;
        }
        map[d.id] = { total: 7, approved };
      }
      setCountsByDay(map);
    };

    if (!client) {
      if (isDemoSession) applyDemoCounts();
      return;
    }

    const loadCounts = async () => {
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
        if (isDemoSession) applyDemoCounts();
        return;
      }

      const approvedTaskIds = new Set((subsRes.data ?? []).map((s) => s.task_id));
      const map: Record<string, DayProgressCount> = {};

      for (const t of tasksRes.data ?? []) {
        const entry = map[t.challenge_day_id] ?? { total: 0, approved: 0 };
        entry.total += 1;
        if (approvedTaskIds.has(t.id)) entry.approved += 1;
        map[t.challenge_day_id] = entry;
      }

      setCountsByDay(map);
    };

    void loadCounts();
  }, [user, profile, isDemoSession, days]);

  const completedDaysCount = days.filter((day) => {
    const c = countsByDay[day.id];
    return c && c.total > 0 && c.approved >= c.total;
  }).length;
  const remainingDaysCount = Math.max(0, days.length - completedDaysCount);

  const visibleWeeks =
    weekFilter === 'all'
      ? WEEKLY_SECTIONS
      : WEEKLY_SECTIONS.filter((w) => w.key === weekFilter);

  const getDaysInWeek = (minDay: number, maxDay: number): ChallengeDay[] =>
    days.filter((d) => d.day_number >= minDay && d.day_number <= maxDay);

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Track Overview Header */}
        <Card variant="mission" className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="blue">My Track</Badge>
                {activeDay && (
                  <Badge tone="purple">
                    Current Milestone: {activeDay.phase} (Day {activeDay.day_number})
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight">
                {profile?.track?.name ?? '30-Day Execution Roadmap'}
              </h1>
              <p className="text-sm text-text-secondary max-w-2xl">
                {profile?.track?.description ??
                  'December 2–31, 2026 structured roadmap. Future days open read-only until their scheduled date.'}
              </p>
            </div>

            <div className="flex items-center gap-6 shrink-0 text-sm">
              <div>
                <p className="text-xs text-text-muted">Completed Days</p>
                <p className="text-xl font-semibold text-status-success tabular-nums">
                  {completedDaysCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Remaining</p>
                <p className="text-xl font-semibold text-text-primary tabular-nums">
                  {remainingDaysCount}
                </p>
              </div>
            </div>
          </div>

          <ProgressBar
            value={completedDaysCount}
            max={Math.max(1, days.length)}
            label="Overall Track Completion"
          />
        </Card>

        <Tabs<WeekFilter>
          value={weekFilter}
          onChange={setWeekFilter}
          options={[
            { value: 'all', label: 'All 30 Days' },
            { value: 'w1', label: 'Week 1' },
            { value: 'w2', label: 'Week 2' },
            { value: 'w3', label: 'Week 3' },
            { value: 'w4', label: 'Week 4' },
          ]}
        />

        {loading ? (
          <GridSkeleton count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void refreshDays()} />
        ) : (
          <div className="space-y-8">
            {visibleWeeks.map((week) => {
              const weekDays = getDaysInWeek(week.minDay, week.maxDay);
              if (weekDays.length === 0) return null;

              return (
                <section key={week.key} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                    <h2 className="text-lg font-semibold text-text-primary">{week.title}</h2>
                    <span className="text-xs text-text-muted tabular-nums">
                      Days {week.minDay}–{week.maxDay}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {weekDays.map((day) => {
                      const counts = countsByDay[day.id] ?? { total: 0, approved: 0 };
                      const state = computeDayState(
                        day,
                        canonicalToday,
                        counts.approved,
                        counts.total
                      );
                      return (
                        <DayCard
                          key={day.id}
                          day={day}
                          state={state}
                          completedCount={counts.approved}
                          totalCount={counts.total}
                        />
                      );
                    })}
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
