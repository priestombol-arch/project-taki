import { Trophy } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { LeaderboardTable } from '@/components/features/LeaderboardTable';
import { Badge } from '@/components/ui/Badge';
import { TaskListSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { useAuth } from '@/hooks/useAuth';
import { useLeaderboard } from '@/hooks/useLeaderboard';

export function LeaderboardPage() {
  const { user } = useAuth();
  const { entries, loading, error, refreshLeaderboard } = useLeaderboard(100);
  const myEntry = entries.find((e) => e.user_id === user?.id);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight flex items-center gap-2.5">
              <Trophy className="h-6 w-6 text-accent-purple" />
              Leaderboard
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Ranked by confirmed task points (5 pts per confirmed task). Tie-break: earliest
              timestamp reaching the score.
            </p>
          </div>

          {myEntry && (
            <Badge tone="purple" className="self-start text-xs px-3.5 py-1.5">
              Your Rank: #{myEntry.rank} · {myEntry.total_points} pts
            </Badge>
          )}
        </div>

        {loading ? (
          <TaskListSkeleton count={5} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void refreshLeaderboard()} />
        ) : (
          <LeaderboardTable entries={entries} currentUserId={user?.id} />
        )}
      </div>
    </AppShell>
  );
}
