import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';
import { Card } from './Card';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <Card className="py-10 px-6 text-center flex flex-col items-center gap-3">
      <div className="h-11 w-11 rounded-control bg-white/[0.05] border border-border-subtle flex items-center justify-center text-text-secondary">
        {icon ?? <Inbox className="h-5 w-5" />}
      </div>
      <div className="space-y-1 max-w-md">
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        <p className="text-sm text-text-secondary">{description}</p>
      </div>
      {action && <div className="pt-1">{action}</div>}
    </Card>
  );
}
