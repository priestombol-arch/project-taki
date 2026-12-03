import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { Spinner } from '@/components/ui/Spinner';
import { Card } from '@/components/ui/Card';

interface ProtectedRouteProps {
  children: ReactNode;
  requireOnboarding?: boolean;
  adminOnly?: boolean;
}

export function ProtectedRoute({
  children,
  requireOnboarding = true,
  adminOnly = false,
}: ProtectedRouteProps) {
  const location = useLocation();
  const { user, loading: authLoading, isConfigured, isDemoSession } = useAuth();
  const { profile, isAdmin, loading: profileLoading, error: profileError } = useProfile();

  if (!isConfigured && !isDemoSession) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
        <Card glass className="max-w-lg w-full space-y-3">
          <h1 className="text-xl font-bold text-white">Supabase Configuration Required</h1>
          <p className="text-sm text-text-secondary">
            Project Taki requires real Supabase authentication and PostgreSQL persistence. Add your{' '}
            <code className="text-accent-blue">VITE_SUPABASE_URL</code> and{' '}
            <code className="text-accent-blue">VITE_SUPABASE_ANON_KEY</code> to{' '}
            <code className="text-accent-blue">.env.local</code> and restart the dev server.
          </p>
        </Card>
      </div>
    );
  }

  if (authLoading || (user && profileLoading)) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (profileError) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
        <Card className="max-w-md w-full space-y-3 border-status-danger/35">
          <h2 className="text-lg font-semibold text-text-primary">Unable to load account</h2>
          <p className="text-sm text-status-danger">{profileError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center rounded-control bg-bg-elevated border border-border-glass px-3.5 py-2 text-xs font-medium text-text-primary hover:bg-white/[0.08]"
          >
            Retry
          </button>
        </Card>
      </div>
    );
  }

  if (requireOnboarding && !profile) {
    return <Navigate to="/onboarding" replace />;
  }

  if (!requireOnboarding && profile && location.pathname === '/onboarding') {
    return <Navigate to="/dashboard" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
