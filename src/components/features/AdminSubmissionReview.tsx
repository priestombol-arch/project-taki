import { useCallback, useEffect, useState } from 'react';
import { Check, Eye, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { TaskListSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { supabase } from '@/lib/supabase';
import type { AdminSubmissionItem } from '@/lib/types';

export function AdminSubmissionReview() {
  const [items, setItems] = useState<AdminSubmissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [rejectTarget, setRejectTarget] = useState<AdminSubmissionItem | null>(null);
  const [rejectNotes, setRejectNotes] = useState<Record<string, string>>({});

  const loadQueue = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('task_submissions')
        .select(
          '*, task:tasks(id, title, instructions, category, challenge_day_id), profile:profiles(id, first_name, username)'
        )
        .order('submitted_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setItems((data ?? []) as AdminSubmissionItem[]);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load review queue.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadQueue();
  }, [loadQueue]);

  const openEvidence = async (path: string) => {
    if (!supabase) return;
    const { data, error } = await supabase.storage
      .from('task-evidence')
      .createSignedUrl(path, 120);
    if (error || !data?.signedUrl) {
      toast.error('Could not generate signed URL for evidence.');
      return;
    }
    setPreviewUrl(data.signedUrl);
  };

  const review = async (submissionId: string, decision: 'approved' | 'rejected') => {
    if (!supabase) return;
    setProcessingId(submissionId);
    try {
      const { error } = await supabase.rpc('review_submission', {
        p_submission_id: submissionId,
        p_decision: decision,
        p_review_note: rejectNotes[submissionId] ?? null,
      });
      if (error) throw error;
      toast.success(`Submission ${decision}.`);
      setRejectTarget(null);
      await loadQueue();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Review action failed.');
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return <TaskListSkeleton count={4} />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="Review queue is clear"
        description="Participant screenshot submissions awaiting review will appear here."
      />
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id} className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-text-primary">
                {item.profile?.first_name ?? 'Participant'} (@{item.profile?.username ?? 'user'})
              </p>
              <p className="text-xs text-text-secondary mt-0.5">
                Task: {item.task?.title ?? item.task_id}
              </p>
            </div>
            <Badge
              tone={
                item.status === 'approved'
                  ? 'success'
                  : item.status === 'rejected'
                  ? 'danger'
                  : 'warning'
              }
            >
              {item.status}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void openEvidence(item.evidence_path)}
            >
              <Eye className="h-3.5 w-3.5" />
              View Evidence
            </Button>

            {item.status === 'pending' && (
              <>
                <Button
                  size="sm"
                  variant="accent"
                  loading={processingId === item.id}
                  onClick={() => void review(item.id, 'approved')}
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve (+5 pts)
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  loading={processingId === item.id}
                  onClick={() => setRejectTarget(item)}
                >
                  <X className="h-3.5 w-3.5" />
                  Reject
                </Button>
              </>
            )}
          </div>
        </Card>
      ))}

      <Modal
        open={Boolean(previewUrl)}
        onClose={() => setPreviewUrl(null)}
        title="Submitted Evidence"
      >
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Participant task evidence"
            className="w-full max-h-[65vh] object-contain rounded-control border border-border-subtle bg-bg-primary"
          />
        )}
      </Modal>

      <Modal
        open={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        title="Confirm Submission Rejection"
      >
        {rejectTarget && (
          <div className="space-y-4">
            <p className="text-sm text-text-secondary">
              Provide a clear reason so{' '}
              <strong className="text-text-primary">@{rejectTarget.profile?.username}</strong> knows
              what to resubmit for &ldquo;{rejectTarget.task?.title}&rdquo;.
            </p>
            <Input
              label="Rejection reason"
              placeholder="e.g. Screenshot only shows tutorial video, not finished output."
              value={rejectNotes[rejectTarget.id] ?? ''}
              onChange={(e) =>
                setRejectNotes((prev) => ({
                  ...prev,
                  [rejectTarget.id]: e.target.value,
                }))
              }
            />
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setRejectTarget(null)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                loading={processingId === rejectTarget.id}
                onClick={() => void review(rejectTarget.id, 'rejected')}
              >
                Confirm Rejection
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
