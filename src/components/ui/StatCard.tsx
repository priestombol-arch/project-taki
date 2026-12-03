import type { ReactNode } from 'react';
import { Card } from './Card';

type StatTone = 'blue' | 'purple' | 'success' | 'neutral';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon: ReactNode;
  tone?: StatTone;
}

const iconBgMap: Record<StatTone, string> = {
  blue: 'bg-accent-blue/15 text-accent-blue border-accent-blue/25',
  purple: 'bg-accent-purple/15 text-accent-violet border-accent-purple/25',
  success: 'bg-status-success/15 text-status-success border-status-success/25',
  neutral: 'bg-white/[0.06] text-text-secondary border-border-subtle',
};

export function StatCard({
  label,
  value,
  helper,
  icon,
  tone = 'neutral',
}: StatCardProps) {
  return (
    <Card className="p-4 h-full flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-text-secondary truncate">{label}</span>
        <span
          className={`h-8 w-8 rounded-control border flex items-center justify-center shrink-0 ${iconBgMap[tone]}`}
        >
          {icon}
        </span>
      </div>
      <div>
        <p className="text-2xl font-semibold text-text-primary tabular-nums tracking-tight leading-none">
          {value}
        </p>
        {helper && (
          <p className="text-xs text-text-muted mt-1.5 truncate">{helper}</p>
        )}
      </div>
    </Card>
  );
}
