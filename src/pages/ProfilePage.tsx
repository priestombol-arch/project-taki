import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProfileEditor } from '@/components/features/ProfileEditor';
import { ParticipationCard } from '@/components/features/ParticipationCard';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useStreak } from '@/hooks/useStreak';
import { formatScheduledDate } from '@/lib/dates';

export function ProfilePage() {
  const { user } = useAuth();
  const { profile, tracks, config, updateProfile } = useProfile();
  const { stats } = useStreak();

  if (!profile) {
    return (
      <AppShell>
        <EmptyState
          title="Profile not found"
          description="Complete onboarding to set up your participant profile and AI track."
          action={
            <Link to="/onboarding">
              <Button>Complete Onboarding</Button>
            </Link>
          }
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary tracking-tight">
            Profile &amp; Participation Card
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Manage your participant identity and share your Project Taki card.
          </p>
        </div>

        {/* Account & Challenge Metadata */}
        <Card className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <p className="text-text-muted">Email</p>
            <p className="text-sm font-medium text-text-primary mt-0.5 truncate">
              {user?.email ?? '—'}
            </p>
          </div>
          <div>
            <p className="text-text-muted">Selected Track</p>
            <p className="text-sm font-medium text-text-primary mt-0.5">
              {profile.track?.name ?? '—'}
            </p>
          </div>
          <div>
            <p className="text-text-muted">Challenge Start</p>
            <p className="text-sm font-medium text-text-primary mt-0.5">
              {formatScheduledDate(config.start_date)}
            </p>
          </div>
          <div>
            <p className="text-text-muted">Confirmed Tasks</p>
            <p className="text-sm font-semibold text-accent-violet mt-0.5 tabular-nums">
              {stats?.completed_tasks ?? 0} tasks ({stats?.total_points ?? 0} pts)
            </p>
          </div>
        </Card>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-text-primary">Shareable Participation Card</h2>
          <ParticipationCard profile={profile} totalPoints={stats?.total_points ?? 0} />
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-text-primary">Profile Details</h2>
          <ProfileEditor
            profile={profile}
            tracks={tracks}
            config={config}
            onSave={updateProfile}
          />
        </section>
      </div>
    </AppShell>
  );
}
