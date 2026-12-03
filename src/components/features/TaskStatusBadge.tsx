import { CheckCircle2, Clock, Lock, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { SubmissionStatus } from '@/lib/types';

interface TaskStatusBadgeProps {
  status?: SubmissionStatus | null;
  locked?: boolean;
}

export function TaskStatusBadge({ status, locked = false }: TaskStatusBadgeProps) {
  if (locked) {
    return (
      <Badge tone="neutral">
        <Lock className="h-3 w-3" />
        Preview Locked
      </Badge>
    );
  }

  if (status === 'approved') {
    return (
      <Badge tone="success">
        <CheckCircle2 className="h-3 w-3" />
        Confirmed (+5 pts)
      </Badge>
    );
  }

  if (status === 'pending') {
    return (
      <Badge tone="warning">
        <Clock className="h-3 w-3" />
        Pending Review
      </Badge>
    );
  }

  if (status === 'rejected') {
    return (
      <Badge tone="danger">
        <XCircle className="h-3 w-3" />
        Needs Resubmission
      </Badge>
    );
  }

  return <Badge tone="blue">Ready to Submit</Badge>;
}
