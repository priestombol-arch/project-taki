import { useEffect, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { ResourceCard } from '@/components/features/ResourceCard';
import { Tabs } from '@/components/ui/Tabs';
import { GridSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { DEMO_RESOURCES } from '@/lib/demoAuth';
import { supabase } from '@/lib/supabase';
import type { Resource } from '@/lib/types';

export function ResourcesPage() {
  const { isDemoSession } = useAuth();
  const { profile, tracks } = useProfile();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterMode, setFilterMode] = useState<'my_track' | 'all'>('my_track');

  const loadResources = async () => {
    const client = supabase;
    if (!client) {
      if (isDemoSession) setResources(DEMO_RESOURCES);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchErr } = await client
        .from('resources')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true });
      if (fetchErr && !isDemoSession) throw fetchErr;
      const rows = (data ?? []) as Resource[];
      setResources(rows.length > 0 ? rows : isDemoSession ? DEMO_RESOURCES : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load resources.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadResources();
  }, [isDemoSession]);

  const trackMap = new Map(tracks.map((t) => [t.id, t.name]));

  const filtered =
    filterMode === 'all' || !profile
      ? resources
      : resources.filter(
          (r) => r.track_id === null || r.track_id === profile.selected_track_id
        );

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight">
              Learn &amp; Resources
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Curated YouTube search guides for your track and client acquisition. Watch only what
              you need, then execute.
            </p>
          </div>

          <Tabs<'my_track' | 'all'>
            value={filterMode}
            onChange={setFilterMode}
            options={[
              { value: 'my_track', label: 'My Track + Shared' },
              { value: 'all', label: 'All Tracks' },
            ]}
          />
        </div>

        {loading ? (
          <GridSkeleton count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void loadResources()} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No learning resources found"
            description="Switch to All Tracks or verify your resources seed data."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((res) => (
              <ResourceCard
                key={res.id}
                resource={res}
                trackName={res.track_id ? trackMap.get(res.track_id) : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
