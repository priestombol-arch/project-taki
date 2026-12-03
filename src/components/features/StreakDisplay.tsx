import { Flame } from 'lucide-react';

interface StreakDisplayProps {
  currentStreak: number;
  longestStreak?: number;
}

export function StreakDisplay({ currentStreak, longestStreak = 0 }: StreakDisplayProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-control bg-accent-purple/15 border border-accent-purple/30 flex items-center justify-center shrink-0">
        <Flame
          className={`h-5 w-5 ${
            currentStreak > 0 ? 'text-status-warning' : 'text-text-muted'
          }`}
        />
      </div>
      <div>
        <p className="text-xs font-medium text-text-secondary">Current Streak</p>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold text-text-primary tabular-nums">
            {currentStreak} {currentStreak === 1 ? 'day' : 'days'}
          </span>
          {longestStreak > 0 && (
            <span className="text-xs text-text-muted">Best: {longestStreak}</span>
          )}
        </div>
      </div>
    </div>
  );
}
