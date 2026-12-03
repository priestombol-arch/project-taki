import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';

export function AuthPage() {
  const { user, loading, isConfigured, signInWithGoogle, signInWithEmail, signUpWithEmail } =
    useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleGoogle = async () => {
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Google sign-in failed.');
      setSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'signin') {
        await signInWithEmail(email, password);
        toast.success('Signed in.');
      } else {
        await signUpWithEmail(email, password);
        toast.success('Account created. Check your email if confirmation is enabled.');
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <Badge tone="blue">Dec 2–31, 2026 · 30-Day Challenge</Badge>
          </div>
          <h1 className="text-3xl font-semibold text-text-primary tracking-tight">
            Project Taki
          </h1>
          <p className="text-sm text-text-secondary">
            Daily AI skill execution, screenshot proof, points, and accountability.
          </p>
        </div>

        <Card variant="elevated" className="p-6 space-y-5">
          {!isConfigured && (
            <div className="rounded-control border border-status-warning/40 bg-status-warning/10 p-3 text-xs text-status-warning">
              Add <code className="text-text-primary">VITE_SUPABASE_URL</code> and{' '}
              <code className="text-text-primary">VITE_SUPABASE_ANON_KEY</code> to{' '}
              <code className="text-text-primary">.env.local</code> to enable authentication.
            </div>
          )}

          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="w-full"
            disabled={!isConfigured || submitting}
            onClick={() => void handleGoogle()}
          >
            Continue with Google
          </Button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-border-subtle" />
            <span className="mx-3 text-xs uppercase tracking-wider text-text-muted">
              or with email
            </span>
            <div className="flex-grow border-t border-border-subtle" />
          </div>

          <form onSubmit={(e) => void handleEmailSubmit(e)} className="space-y-4">
            <Input
              label="Email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />

            <Input
              label="Password"
              type="password"
              required
              minLength={6}
              autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />

            <Button
              type="submit"
              size="lg"
              className="w-full"
              loading={submitting}
              disabled={!isConfigured}
            >
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="text-center text-xs text-text-secondary">
            {mode === 'signin' ? 'New to Project Taki? ' : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
              className="font-medium text-accent-blue hover:underline"
            >
              {mode === 'signin' ? 'Create an account' : 'Sign in'}
            </button>
          </p>
        </Card>
      </div>
    </div>
  );
}
