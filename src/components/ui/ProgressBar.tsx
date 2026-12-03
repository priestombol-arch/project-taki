interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showPercent?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  max,
  label,
  showPercent = true,
  className = '',
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const pct = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  return (
    <div className={className}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between text-xs text-text-secondary mb-1.5">
          <span>{label ?? ''}</span>
          {showPercent && (
            <span className="font-semibold text-text-primary tabular-nums">{pct}%</span>
          )}
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-pill bg-white/[0.08]">
        <div
          className="h-full rounded-pill gradient-progress transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
