import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Spinner } from './Spinner';

type ButtonVariant = 'primary' | 'purple' | 'secondary' | 'accent' | 'destructive' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-blue hover:bg-accent-blue-neon text-white border border-white/10 shadow-surface',
  purple:
    'bg-accent-purple hover:bg-purple-500 text-white border border-white/10 shadow-surface',
  secondary:
    'bg-bg-elevated hover:bg-white/[0.08] text-text-primary border border-border-glass',
  accent:
    'bg-accent-blue/15 hover:bg-accent-blue/25 text-accent-blue border border-accent-blue/35',
  destructive:
    'bg-status-danger/15 hover:bg-status-danger/25 text-status-danger border border-status-danger/35',
  ghost:
    'bg-transparent hover:bg-white/[0.05] text-text-secondary hover:text-text-primary border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-control min-h-[36px]',
  md: 'px-4 py-2 text-sm rounded-control min-h-[42px]',
  lg: 'px-5 py-3 text-sm sm:text-base rounded-control min-h-[46px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
