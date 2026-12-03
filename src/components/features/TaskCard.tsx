import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  ArrowUpRight,
  AlertCircle,
  Lock,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TaskStatusBadge } from './TaskStatusBadge';
import { SubmissionStatus } from './SubmissionStatus';
import { EvidenceUploader } from './EvidenceUploader';
import type { EvidencePolicy, TaskCategory, TaskWithSubmission } from '@/lib/types';

export type TaskGroupKey = 'learn' | 'execute' | 'acquire';

export function getTaskGroup(category: TaskCategory): {
  key: TaskGroupKey;
  label: string;
  tone: 'blue' | 'purple' | 'success';
} {
  if (category === 'learning') {
    return { key: 'learn', label: 'Learn', tone: 'blue' };
  }
  if (category === 'outbound') {
    return { key: 'acquire', label: 'Acquire Clients', tone: 'purple' };
  }
  return { key: 'execute', label: 'Execute', tone: 'success' };
}

interface TaskCardProps {
  task: TaskWithSubmission;
  isEligible: boolean;
  evidencePolicy: EvidencePolicy;
  onUpload: (task: TaskWithSubmission, file: File) => Promise<void>;
  defaultExpanded?: boolean;
  compact?: boolean;
}

export function TaskCard({
  task,
  isEligible,
  evidencePolicy,
  onUpload,
  defaultExpanded = false,
  compact = false,
}: TaskCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const status = task.submission?.status;
  const isApproved = status === 'approved';
  const isPending = status === 'pending';
  const isRejected = status === 'rejected';
  const group = getTaskGroup(task.category);

  const handleCheckboxClick = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <Card
      className={`p-0 overflow-hidden transition-colors ${
        isApproved
          ? 'border-status-success/25 bg-bg-secondary/80'
          : expanded
          ? 'border-accent-blue/35'
          : 'hover:border-border-glass'
      }`}
    >
      <div className={`flex items-start gap-3.5 ${compact ? 'p-3.5' : 'p-4 sm:p-5'}`}>
        {/* Completion Indicator / Expand Trigger */}
        <button
          type="button"
          onClick={handleCheckboxClick}
          aria-label={
            isApproved
              ? `${task.title} completed`
              : isEligible
              ? `Open submission for ${task.title}`
              : `${task.title} locked preview`
          }
          className={`mt-0.5 h-6 w-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
            !isEligible
              ? 'border-border-subtle bg-white/[0.03] text-text-muted'
              : isApproved
              ? 'border-status-success bg-status-success text-bg-primary'
              : isPending
              ? 'border-status-warning bg-status-warning/20 text-status-warning'
              : isRejected
              ? 'border-status-danger bg-status-danger/20 text-status-danger'
              : 'border-border-glass bg-bg-primary hover:border-accent-blue text-transparent hover:text-accent-blue/60'
          }`}
        >
          {!isEligible ? (
            <Lock className="h-3 w-3" />
          ) : isApproved ? (
            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          ) : isPending ? (
            <Clock className="h-3.5 w-3.5" />
          ) : isRejected ? (
            <AlertCircle className="h-3.5 w-3.5" />
          ) : (
            <Check className="h-3 w-3" />
          )}
        </button>

        {/* Main Row Content */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="flex-1 min-w-0 text-left flex items-start justify-between gap-3"
        >
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={group.tone}>{group.label}</Badge>
              <TaskStatusBadge status={status} locked={!isEligible} />
              {task.estimated_minutes && (
                <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                  <Clock className="h-3 w-3" />
                  {task.estimated_minutes}m
                </span>
              )}
              <span className="text-xs font-medium text-accent-violet tabular-nums">
                +{task.points_value} pts
              </span>
            </div>

            <h3
              className={`text-sm sm:text-base font-medium leading-snug ${
                isApproved ? 'text-text-secondary line-through decoration-white/25' : 'text-text-primary'
              }`}
            >
              {task.sort_order}. {task.title}
            </h3>

            {!expanded && !compact && (
              <p className="text-xs text-text-secondary line-clamp-1">{task.instructions}</p>
            )}
          </div>

          <ChevronDown
            className={`h-4 w-4 text-text-muted shrink-0 mt-1 transition-transform duration-150 ${
              expanded ? 'rotate-180 text-text-primary' : ''
            }`}
          />
        </button>
      </div>

      {expanded && (
        <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-border-subtle space-y-4 bg-bg-primary/35">
          <p className="text-sm text-text-secondary leading-relaxed">{task.instructions}</p>

          <div className="flex flex-wrap items-center gap-3">
            {task.resource_url && (
              <a
                href={task.resource_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-control bg-accent-blue/15 border border-accent-blue/30 px-3 py-1.5 text-xs font-medium text-accent-blue hover:bg-accent-blue/20 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Resource
              </a>
            )}
            <Link
              to={`/tasks/${task.id}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              {isApproved ? 'View uploaded proof' : 'Full task view'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <SubmissionStatus submission={task.submission} evidencePolicy={evidencePolicy} />

          <EvidenceUploader task={task} disabled={!isEligible} onUpload={onUpload} />
        </div>
      )}
    </Card>
  );
}
