import type { HTMLAttributes, ReactNode } from 'react';

type CardVariant = 'default' | 'elevated' | 'mission' | 'glass';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  glass?: boolean;
  children: ReactNode;
}

const variantMap: Record<CardVariant, string> = {
  default: 'surface-card',
  elevated: 'surface-elevated',
  mission: 'mission-surface',
  glass: 'glass-surface shadow-glass',
};

export function Card({
  variant,
  glass = false,
  className = '',
  children,
  ...props
}: CardProps) {
  const resolvedVariant = variant ?? (glass ? 'glass' : 'default');

  return (
    <div
      className={`${variantMap[resolvedVariant]} rounded-card p-5 transition-colors duration-150 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
