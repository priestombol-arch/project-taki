import { CheckCircle2, Clock, Info, XCircle } from 'lucide-react';
import type { EvidencePolicy, TaskSubmission } from '@/lib/types';

interface SubmissionStatusProps {
  submission?: TaskSubmission | null;
  evidencePolicy: EvidencePolicy;
}

export function SubmissionStatus({ submission, evidencePolicy }: SubmissionStatusProps) {
  if (!submission) {
    return (
      <div className="rounded-control bg-bg-primary border border-border-subtle p-3 text-xs text-text-secondary flex items-start gap-2.5">
        <Info className="h-4 w-4 text-accent-blue shrink-0 mt-0.5" />
        <p>
          {evidencePolicy === 'auto_accept'
            ? 'Upload a clear screenshot showing your completed work. Your screenshot is saved as your submission record and awards 5 points once recorded.'
            : 'Upload a clear screenshot showing your completed work. An administrator will verify your evidence before awarding 5 points.'}
        </p>
      </div>
    );
  }

  if (submission.status === 'approved') {
    return (
      <div className="rounded-control bg-status-success/10 border border-status-success/30 p-3 text-xs text-text-primary flex items-start gap-2.5">
        <CheckCircle2 className="h-4 w-4 text-status-success shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-status-success">
            Evidence confirmed — 5 points awarded
          </p>
          {submission.review_note && (
            <p className="text-text-secondary mt-0.5">{submission.review_note}</p>
          )}
        </div>
      </div>
    );
  }

  if (submission.status === 'pending') {
    return (
      <div className="rounded-control bg-status-warning/10 border border-status-warning/30 p-3 text-xs text-text-primary flex items-start gap-2.5">
        <Clock className="h-4 w-4 text-status-warning shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-status-warning">
            Evidence uploaded — awaiting confirmation
          </p>
          <p className="text-text-secondary mt-0.5">
            Points are added automatically once your submission is confirmed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-control bg-status-danger/10 border border-status-danger/30 p-3 text-xs text-text-primary flex items-start gap-2.5">
      <XCircle className="h-4 w-4 text-status-danger shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold text-status-danger">
          Submission rejected — please upload new evidence
        </p>
        {submission.review_note && (
          <p className="text-text-secondary mt-0.5">Reason: {submission.review_note}</p>
        )}
      </div>
    </div>
  );
}
