import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { EVIDENCE_UPLOAD_LIMITS } from '@/lib/constants';
import { getDateStringInTimezone, isDayEligibleForSubmission } from '@/lib/dates';
import {
  DEMO_CHALLENGE_DAYS,
  getDemoSubmissions,
  getDemoTasksForDay,
  saveDemoSubmission,
} from '@/lib/demoAuth';
import type { ChallengeDay, Task, TaskSubmission, TaskWithSubmission } from '@/lib/types';

export function useTasks(dayNumber?: number) {
  const { user, isDemoSession } = useAuth();
  const { profile, config } = useProfile();

  const [day, setDay] = useState<ChallengeDay | null>(null);
  const [tasks, setTasks] = useState<TaskWithSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const canonicalToday = getDateStringInTimezone(config.canonical_timezone);

  const fetchTasks = useCallback(async () => {
    if (!user || !profile) {
      setLoading(false);
      return;
    }

    const loadDemoFallback = () => {
      const target =
        dayNumber !== undefined
          ? DEMO_CHALLENGE_DAYS.find((d) => d.day_number === dayNumber) ?? null
          : DEMO_CHALLENGE_DAYS.find((d) => d.scheduled_date === canonicalToday) ??
            (canonicalToday < DEMO_CHALLENGE_DAYS[0].scheduled_date
              ? DEMO_CHALLENGE_DAYS[0]
              : DEMO_CHALLENGE_DAYS[DEMO_CHALLENGE_DAYS.length - 1]);

      setDay(target);
      if (!target) {
        setTasks([]);
        return;
      }

      const demoTasks = getDemoTasksForDay(
        target.id,
        target.day_number,
        profile.selected_track_id,
        profile.track?.slug
      );
      const demoSubs = getDemoSubmissions();
      setTasks(
        demoTasks.map((t) => ({
          ...t,
          submission: demoSubs[t.id] ?? null,
        }))
      );
    };

    if (!supabase) {
      if (isDemoSession) loadDemoFallback();
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let targetDay: ChallengeDay | null = null;

      if (dayNumber !== undefined) {
        const { data, error: dayErr } = await supabase
          .from('challenge_days')
          .select('*')
          .eq('day_number', dayNumber)
          .eq('is_published', true)
          .maybeSingle();
        if (dayErr) throw dayErr;
        targetDay = (data as ChallengeDay | null) ?? null;
      } else {
        // Resolve today's challenge day or Day 1 preview before challenge starts
        const { data: daysData, error: daysErr } = await supabase
          .from('challenge_days')
          .select('*')
          .eq('is_published', true)
          .order('day_number', { ascending: true });
        if (daysErr) throw daysErr;

        const allDays = (daysData ?? []) as ChallengeDay[];
        targetDay =
          allDays.find((d) => d.scheduled_date === canonicalToday) ??
          (canonicalToday < (allDays[0]?.scheduled_date ?? '') ? allDays[0] : allDays[allDays.length - 1]) ??
          null;
      }

      if (!targetDay) {
        if (isDemoSession) {
          loadDemoFallback();
        } else {
          setDay(null);
          setTasks([]);
        }
        setLoading(false);
        return;
      }

      setDay(targetDay);

      const { data: taskRows, error: tasksErr } = await supabase
        .from('tasks')
        .select('*')
        .eq('challenge_day_id', targetDay.id)
        .eq('is_published', true)
        .or(`track_id.is.null,track_id.eq.${profile.selected_track_id}`)
        .order('sort_order', { ascending: true });

      if (tasksErr) throw tasksErr;
      const fetchedTasks = (taskRows ?? []) as Task[];

      if (fetchedTasks.length === 0) {
        if (isDemoSession) {
          loadDemoFallback();
        } else {
          setTasks([]);
        }
        setLoading(false);
        return;
      }

      const taskIds = fetchedTasks.map((t) => t.id);
      const { data: subRows, error: subErr } = await supabase
        .from('task_submissions')
        .select('*')
        .eq('user_id', user.id)
        .in('task_id', taskIds);

      if (subErr && !isDemoSession) throw subErr;
      const submissionsMap = new Map<string, TaskSubmission>();
      for (const s of (subRows ?? []) as TaskSubmission[]) {
        submissionsMap.set(s.task_id, s);
      }

      setTasks(
        fetchedTasks.map((t) => ({
          ...t,
          submission: submissionsMap.get(t.id) ?? null,
        }))
      );
    } catch (err) {
      if (isDemoSession) {
        loadDemoFallback();
      } else {
        setError(err instanceof Error ? err.message : 'Failed to load tasks.');
      }
    } finally {
      setLoading(false);
    }
  }, [user, profile, dayNumber, canonicalToday, isDemoSession]);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  const submitEvidence = async (task: TaskWithSubmission, file: File) => {
    if (!user || !day) {
      throw new Error('You must be signed in with an active day to submit evidence.');
    }

    if (!isDayEligibleForSubmission(day.scheduled_date, canonicalToday)) {
      throw new Error('This day is in preview mode. Submissions open on its scheduled date.');
    }

    if (!EVIDENCE_UPLOAD_LIMITS.acceptedMimeTypes.includes(file.type as (typeof EVIDENCE_UPLOAD_LIMITS.acceptedMimeTypes)[number])) {
      throw new Error(`Unsupported file type. Upload ${EVIDENCE_UPLOAD_LIMITS.acceptedExtensionsLabel}.`);
    }

    if (file.size > EVIDENCE_UPLOAD_LIMITS.maxBytes) {
      throw new Error('File exceeds the 10 MB size limit.');
    }

    if (isDemoSession) {
      saveDemoSubmission(task.id, file);
      await fetchTasks();
      return;
    }

    if (!supabase) {
      throw new Error('Supabase is not configured.');
    }

    const safeExt = file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'png';
    const submissionUuid = crypto.randomUUID();
    const storagePath = `${user.id}/${task.id}/${submissionUuid}/evidence.${safeExt}`;

    const { error: uploadError } = await supabase.storage
      .from('task-evidence')
      .upload(storagePath, file, {
        cacheControl: '3600',
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Evidence upload failed: ${uploadError.message}`);
    }

    try {
      if (task.submission && task.submission.status === 'rejected') {
        const { error: updateErr } = await supabase
          .from('task_submissions')
          .update({
            evidence_path: storagePath,
            status: 'pending',
            submitted_at: new Date().toISOString(),
            reviewed_at: null,
            reviewed_by: null,
            review_note: null,
          })
          .eq('id', task.submission.id)
          .eq('user_id', user.id);

        if (updateErr) throw updateErr;
      } else {
        const { error: insertErr } = await supabase
          .from('task_submissions')
          .insert({
            task_id: task.id,
            user_id: user.id,
            evidence_path: storagePath,
            status: 'pending',
          });

        if (insertErr) throw insertErr;
      }

      await fetchTasks();
    } catch (dbErr) {
      // Clean up orphaned object if database write fails
      await supabase.storage.from('task-evidence').remove([storagePath]);
      throw dbErr;
    }
  };

  return {
    day,
    tasks,
    canonicalToday,
    isEligible: day ? isDayEligibleForSubmission(day.scheduled_date, canonicalToday) : false,
    loading,
    error,
    refreshTasks: fetchTasks,
    submitEvidence,
  };
}
