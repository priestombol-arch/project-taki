import type { ReactNode } from 'react';

type BadgeTone = 'neutral' | 'purple' | 'blue' | 'success' | 'warning' | 'danger';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const toneMap: Record<BadgeTone, string> = {
  neutral: 'bg-white/[0.05] text-text-secondary border-border-subtle',
  purple: 'bg-accent-purple/15 text-accent-violet border-accent-purple/30',
  blue: 'bg-accent-blue/15 text-accent-blue border-accent-blue/30',
  success: 'bg-status-success/15 text-status-success border-status-success/30',
  warning: 'bg-status-warning/15 text-status-warning border-status-warning/30',
  danger: 'bg-status-danger/15 text-status-danger border-status-danger/30',
};

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-0.5 text-xs font-medium ${toneMap[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
