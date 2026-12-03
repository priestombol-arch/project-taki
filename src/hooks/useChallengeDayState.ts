import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { getDateStringInTimezone } from '@/lib/dates';
import { DEMO_CHALLENGE_DAYS } from '@/lib/demoAuth';
import type { ChallengeDay } from '@/lib/types';

export function useChallengeDayState() {
  const { isDemoSession } = useAuth();
  const { config } = useProfile();
  const [days, setDays] = useState<ChallengeDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const canonicalToday = useMemo(
    () => getDateStringInTimezone(config.canonical_timezone),
    [config.canonical_timezone]
  );

  const fetchDays = useCallback(async () => {
    if (!supabase) {
      if (isDemoSession) setDays(DEMO_CHALLENGE_DAYS);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('challenge_days')
        .select('*')
        .eq('is_published', true)
        .order('day_number', { ascending: true });

      if (fetchError) throw fetchError;
      const rows = (data ?? []) as ChallengeDay[];
      setDays(rows.length > 0 ? rows : isDemoSession ? DEMO_CHALLENGE_DAYS : []);
    } catch (err) {
      if (isDemoSession) {
        setDays(DEMO_CHALLENGE_DAYS);
      } else {
        setError(err instanceof Error ? err.message : 'Failed to load challenge schedule.');
      }
    } finally {
      setLoading(false);
    }
  }, [isDemoSession]);

  useEffect(() => {
    void fetchDays();
  }, [fetchDays]);

  const activeDay = useMemo(() => {
    if (days.length === 0) return null;
    const exactMatch = days.find((d) => d.scheduled_date === canonicalToday);
    if (exactMatch) return exactMatch;
    if (canonicalToday < days[0].scheduled_date) return days[0]; // Day 1 preview before launch
    return days[days.length - 1];
  }, [days, canonicalToday]);

  return {
    days,
    canonicalToday,
    activeDay,
    loading,
    error,
    refreshDays: fetchDays,
  };
}
