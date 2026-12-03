import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { getDemoStats } from '@/lib/demoAuth';
import type { ParticipantStats } from '@/lib/types';

export function useStreak() {
  const { user, isDemoSession } = useAuth();
  const { config } = useProfile();
  const [stats, setStats] = useState<ParticipantStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    if (!user) {
      setStats(null);
      setLoading(false);
      return;
    }

    if (!supabase) {
      if (isDemoSession) setStats(getDemoStats(config.canonical_timezone));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: rpcError } = await supabase.rpc('get_participant_stats', {
        p_user_id: user.id,
      });
      if (rpcError) throw rpcError;
      const row = Array.isArray(data) ? data[0] : data;
      setStats((row as ParticipantStats | undefined) ?? null);
    } catch (err) {
      if (isDemoSession) {
        setStats(getDemoStats(config.canonical_timezone));
      } else {
        setError(err instanceof Error ? err.message : 'Failed to load participant stats.');
      }
    } finally {
      setLoading(false);
    }
  }, [user, isDemoSession, config.canonical_timezone]);

  useEffect(() => {
    void fetchStats();
  }, [fetchStats]);

  return {
    stats,
    loading,
    error,
    refreshStats: fetchStats,
  };
}
