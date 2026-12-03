import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TaskListSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { TaskStatusBadge } from '@/components/features/TaskStatusBadge';
import { SubmissionStatus } from '@/components/features/SubmissionStatus';
import { EvidenceUploader } from '@/components/features/EvidenceUploader';
import { getTaskGroup } from '@/components/features/TaskCard';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useTasks } from '@/hooks/useTasks';
import { getDateStringInTimezone, isDayEligibleForSubmission } from '@/lib/dates';
import {
  DEMO_CHALLENGE_DAYS,
  getDemoSubmissions,
  getDemoTasksForDay,
} from '@/lib/demoAuth';
import { supabase } from '@/lib/supabase';
import type { ChallengeDay, Task, TaskSubmission, TaskWithSubmission } from '@/lib/types';

export function TaskDetailPage() {
  const { taskId } = useParams();
  const { user, isDemoSession } = useAuth();
  const { profile, config } = useProfile();

  const [task, setTask] = useState<TaskWithSubmission | null>(null);
  const [day, setDay] = useState<ChallengeDay | null>(null);
  const [evidenceSignedUrl, setEvidenceSignedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { submitEvidence } = useTasks(day?.day_number);

  const loadTask = useCallback(async () => {
    if (!user || !taskId) {
      setLoading(false);
      return;
    }

    const loadDemoTask = () => {
      for (const demoDay of DEMO_CHALLENGE_DAYS) {
        const candidates = getDemoTasksForDay(
          demoDay.id,
          demoDay.day_number,
          profile?.selected_track_id ?? '',
          profile?.track?.slug
        );
        const match = candidates.find((t) => t.id === taskId);
        if (match) {
          setDay(demoDay);
          const sub = getDemoSubmissions()[match.id] ?? null;
          setTask({ ...match, submission: sub });
          setEvidenceSignedUrl(null);
          return true;
        }
      }
      return false;
    };

    if (!supabase) {
      if (isDemoSession) loadDemoTask();
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const { data: taskRow, error: taskErr } = await supabase
        .from('tasks')
        .select('*')
        .eq('id', taskId)
        .maybeSingle();

      if (taskErr) throw taskErr;
      if (!taskRow) {
        if (!isDemoSession || !loadDemoTask()) {
          setTask(null);
        }
        setLoading(false);
        return;
      }

      const [dayRes, subRes] = await Promise.all([
        supabase
          .from('challenge_days')
          .select('*')
          .eq('id', taskRow.challenge_day_id)
          .single(),
        supabase
          .from('task_submissions')
          .select('*')
          .eq('task_id', taskRow.id)
          .eq('user_id', user.id)
          .maybeSingle(),
      ]);

      if (dayRes.error) throw dayRes.error;
      setDay(dayRes.data as ChallengeDay);

      const submission = (subRes.data as TaskSubmission | null) ?? null;
      setTask({ ...(taskRow as Task), submission });

      if (submission?.evidence_path) {
        const { data: signed } = await supabase.storage
          .from('task-evidence')
          .createSignedUrl(submission.evidence_path, 300);
        setEvidenceSignedUrl(signed?.signedUrl ?? null);
      } else {
        setEvidenceSignedUrl(null);
      }
    } catch (err) {
      if (!isDemoSession || !loadDemoTask()) {
        setError(err instanceof Error ? err.message : 'Failed to load task.');
      }
    } finally {
      setLoading(false);
    }
  }, [user, taskId, isDemoSession, profile]);

  useEffect(() => {
    void loadTask();
  }, [loadTask]);

  const canonicalToday = getDateStringInTimezone(config.canonical_timezone);
  const isEligible = day ? isDayEligibleForSubmission(day.scheduled_date, canonicalToday) : false;

  const handleUpload = async (targetTask: TaskWithSubmission, file: File) => {
    await submitEvidence(targetTask, file);
    await loadTask();
  };

  const group = task ? getTaskGroup(task.category) : null;

  return (
    <AppShell>
      <div className="space-y-6">
        <Link
          to={day ? `/roadmap/${day.day_number}` : '/tasks'}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {day ? `Day ${day.day_number}` : 'Daily Tasks'}
        </Link>

        {loading ? (
          <TaskListSkeleton count={2} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void loadTask()} />
        ) : !task || !day ? (
          <EmptyState
            title="Task not found"
            description="This task may belong to another track or has not been published."
          />
        ) : (
          <Card variant="elevated" className="p-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="purple">Day {day.day_number}</Badge>
              {group && <Badge tone={group.tone}>{group.label}</Badge>}
              <TaskStatusBadge status={task.submission?.status} locked={!isEligible} />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
                {task.title}
              </h1>
              <p className="text-sm text-text-secondary leading-relaxed">{task.instructions}</p>
            </div>

            {task.resource_url && (
              <a
                href={task.resource_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-control bg-accent-blue/15 border border-accent-blue/30 px-4 py-2 text-xs font-medium text-accent-blue hover:bg-accent-blue/20"
              >
                <ExternalLink className="h-4 w-4" />
                Open Attached Resource
              </a>
            )}

            <SubmissionStatus
              submission={task.submission}
              evidencePolicy={config.evidence_policy}
            />

            {evidenceSignedUrl && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">
                  Uploaded Screenshot Evidence
                </p>
                <img
                  src={evidenceSignedUrl}
                  alt="Submitted task evidence"
                  className="max-h-80 rounded-control border border-border-subtle object-contain bg-bg-primary"
                />
              </div>
            )}

            <EvidenceUploader task={task} disabled={!isEligible} onUpload={handleUpload} />
          </Card>
        )}
      </div>
    </AppShell>
  );
}
