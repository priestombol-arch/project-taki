import { Award } from 'lucide-react';

interface PointsDisplayProps {
  points: number;
  label?: string;
}

export function PointsDisplay({ points, label = 'Total Points' }: PointsDisplayProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-control bg-accent-purple/15 border border-accent-purple/30 flex items-center justify-center shrink-0">
        <Award className="h-5 w-5 text-accent-violet" />
      </div>
      <div>
        <p className="text-xs font-medium text-text-secondary">{label}</p>
        <p className="text-2xl font-semibold text-text-primary tabular-nums">{points}</p>
      </div>
    </div>
  );
}
