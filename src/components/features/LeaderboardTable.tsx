import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Trophy } from 'lucide-react';
import type { LeaderboardEntry } from '@/lib/types';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  currentUserId?: string;
}

export function LeaderboardTable({ entries, currentUserId }: LeaderboardTableProps) {
  if (entries.length === 0) {
    return (
      <EmptyState
        icon={<Trophy className="h-5 w-5" />}
        title="Leaderboard is open"
        description="Complete your first daily task with screenshot proof to earn 5 points and claim #1."
      />
    );
  }

  const topThree = entries.slice(0, 3);
  const rest = entries.slice(3);

  // Order desktop podium visually: #2, #1, #3 while keeping accessible DOM order or clear labels
  const podiumOrder =
    topThree.length === 3 ? [topThree[1], topThree[0], topThree[2]] : topThree;

  return (
    <div className="space-y-6">
      {/* Top 3 Restrained Podium */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        {podiumOrder.map((entry) => {
          const isFirst = entry.rank === 1;
          const isMe = entry.user_id === currentUserId;
          return (
            <Card
              key={entry.user_id}
              variant={isFirst ? 'mission' : 'default'}
              className={`p-5 flex flex-col items-center text-center gap-3 ${
                isFirst ? 'sm:py-7 border-accent-purple/40' : ''
              } ${isMe ? 'ring-1 ring-accent-blue/60' : ''}`}
            >
              <Badge tone={isFirst ? 'purple' : entry.rank === 2 ? 'blue' : 'neutral'}>
                Rank #{entry.rank}
              </Badge>

              <Avatar name={entry.first_name} avatarPath={entry.avatar_path} size="lg" />

              <div className="min-w-0 w-full">
                <p className="text-base font-semibold text-text-primary truncate">
                  {entry.first_name}
                  {isMe ? ' (You)' : ''}
                </p>
                <p className="text-xs text-text-muted truncate">@{entry.username}</p>
              </div>

              <div className="pt-1 border-t border-border-subtle w-full flex items-center justify-center gap-4 text-xs">
                <div>
                  <span className="text-text-muted">Points </span>
                  <span className="font-semibold text-accent-violet tabular-nums">
                    {entry.total_points}
                  </span>
                </div>
                <div>
                  <span className="text-text-muted">Tasks </span>
                  <span className="font-medium text-text-primary tabular-nums">
                    {entry.completed_tasks}
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Remaining Participants Table */}
      {rest.length > 0 && (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-subtle text-xs font-medium text-text-muted">
                  <th className="py-3 px-4 w-16">Rank</th>
                  <th className="py-3 px-4">Participant</th>
                  <th className="py-3 px-4 text-right">Points</th>
                  <th className="py-3 px-4 text-right hidden sm:table-cell">Tasks completed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {rest.map((entry) => {
                  const isMe = entry.user_id === currentUserId;
                  return (
                    <tr
                      key={entry.user_id}
                      className={
                        isMe ? 'bg-accent-blue/10' : 'hover:bg-white/[0.02] transition-colors'
                      }
                    >
                      <td className="py-3 px-4 font-semibold text-text-secondary tabular-nums">
                        #{entry.rank}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <Avatar
                            name={entry.first_name}
                            avatarPath={entry.avatar_path}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-text-primary truncate">
                                {entry.first_name}
                              </p>
                              {isMe && <Badge tone="blue">You</Badge>}
                            </div>
                            <p className="text-xs text-text-muted truncate">
                              @{entry.username} · {entry.track_name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-accent-violet tabular-nums">
                        {entry.total_points} pts
                      </td>
                      <td className="py-3 px-4 text-right text-text-secondary tabular-nums hidden sm:table-cell">
                        {entry.completed_tasks}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
