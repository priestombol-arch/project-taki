import { AppShell } from '@/components/layout/AppShell';
import { NotificationSettings } from '@/components/features/NotificationSettings';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useProfile } from '@/hooks/useProfile';

export function SettingsPage() {
  const { config } = useProfile();

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight">
            Profile &amp; Settings
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Manage daily reminder preferences and inspect active challenge configuration.
          </p>
        </div>

        <NotificationSettings />

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-text-primary">Active Challenge Policy</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-control bg-bg-primary border border-border-subtle p-3.5">
              <p className="text-text-muted">Canonical Timezone</p>
              <p className="text-sm font-medium text-text-primary mt-1">
                {config.canonical_timezone}
              </p>
            </div>
            <div className="rounded-control bg-bg-primary border border-border-subtle p-3.5">
              <p className="text-text-muted">Verification Policy</p>
              <div className="mt-1.5">
                <Badge tone="purple">
                  {config.evidence_policy === 'auto_accept'
                    ? 'Automatic Submission Record'
                    : 'Administrator Review'}
                </Badge>
              </div>
            </div>
            <div className="rounded-control bg-bg-primary border border-border-subtle p-3.5">
              <p className="text-text-muted">Streak Rule</p>
              <p className="text-sm font-medium text-text-primary mt-1">
                {config.streak_rule === 'at_least_one_task'
                  ? 'At least 1 confirmed task per scheduled day'
                  : 'All daily tasks confirmed'}
              </p>
            </div>
            <div className="rounded-control bg-bg-primary border border-border-subtle p-3.5">
              <p className="text-text-muted">Points Per Confirmed Task</p>
              <p className="text-sm font-medium text-text-primary mt-1 tabular-nums">
                {config.points_per_task} points
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
