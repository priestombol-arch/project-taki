import { useId, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string | null;
}

export function Input({
  label,
  hint,
  error,
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-medium text-text-secondary"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-control bg-bg-primary border px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors min-h-[42px] ${
          error
            ? 'border-status-danger/70 focus:border-status-danger'
            : 'border-border-glass focus:border-accent-blue'
        } disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-xs text-status-danger">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
