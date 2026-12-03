import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { useProfile } from '@/hooks/useProfile';
import { DAILY_TIME_OPTIONS, SKILL_LEVEL_OPTIONS } from '@/lib/constants';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressBar } from '@/components/ui/ProgressBar';
import type { DailyTimeCommitment, SkillLevel } from '@/lib/types';

export function OnboardingPage() {
  const navigate = useNavigate();
  const { tracks, createProfile } = useProfile();

  const [step, setStep] = useState(1);
  const [firstName, setFirstName] = useState('');
  const [username, setUsername] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('beginner');
  const [dailyTime, setDailyTime] = useState<DailyTimeCommitment>('1_to_2h');
  const [selectedTrackId, setSelectedTrackId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleStep1Submit = (e: FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (!firstName.trim()) {
      setNameError('Enter your first name.');
      valid = false;
    } else {
      setNameError(null);
    }

    if (!/^[a-zA-Z0-9_]{3,24}$/.test(username.trim())) {
      setUsernameError('Use 3–24 characters: letters, numbers, or underscores.');
      valid = false;
    } else {
      setUsernameError(null);
    }

    if (valid) setStep(2);
  };

  const handleFinish = async () => {
    if (!selectedTrackId) {
      toast.error('Select your preferred AI track.');
      return;
    }
    setSubmitting(true);
    try {
      await createProfile({
        first_name: firstName.trim(),
        username: username.trim().toLowerCase(),
        selected_track_id: selectedTrackId,
        skill_level: skillLevel,
        daily_time_commitment: dailyTime,
      });
      toast.success('Welcome to Project Taki.');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save onboarding profile.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-xl space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-blue tabular-nums">
            Challenge Setup · Step {step} of 4
          </p>
          <ProgressBar value={step} max={4} />
        </div>

        <Card variant="elevated" className="p-6 sm:p-8 space-y-6">
          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div>
                <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
                  Enter your challenge identity
                </h1>
                <p className="text-sm text-text-secondary mt-1">
                  Used on your daily dashboard, participation card, and leaderboard.
                </p>
              </div>

              <Input
                label="First name"
                type="text"
                required
                maxLength={50}
                autoComplete="given-name"
                value={firstName}
                error={nameError}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  if (nameError) setNameError(null);
                }}
                placeholder="Your first name"
              />

              <Input
                label="Username (lowercase, unique)"
                type="text"
                required
                autoComplete="username"
                value={username}
                error={usernameError}
                onChange={(e) => {
                  setUsername(e.target.value.toLowerCase());
                  if (usernameError) setUsernameError(null);
                }}
                placeholder="e.g. alex_builds"
              />

              <Button type="submit" size="lg" className="w-full">
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
                  What is your current AI skill level?
                </h1>
                <p className="text-sm text-text-secondary mt-1">
                  Helps calibrate your starting pace during Week 1.
                </p>
              </div>

              <div className="space-y-2.5">
                {SKILL_LEVEL_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSkillLevel(opt.value)}
                    className={`w-full text-left rounded-control border p-4 transition-colors ${
                      skillLevel === opt.value
                        ? 'border-accent-blue bg-accent-blue/10'
                        : 'border-border-subtle bg-bg-primary hover:border-border-glass'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-text-primary">{opt.label}</p>
                      {skillLevel === opt.value && (
                        <Check className="h-4 w-4 text-accent-blue shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-text-secondary mt-1">{opt.description}</p>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button type="button" className="flex-1" onClick={() => setStep(3)}>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
                  Daily execution commitment
                </h1>
                <p className="text-sm text-text-secondary mt-1">
                  The 30-day roadmap is designed around 1–2 focused hours per day.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DAILY_TIME_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDailyTime(opt.value)}
                    className={`text-left rounded-control border p-4 transition-colors ${
                      dailyTime === opt.value
                        ? 'border-accent-blue bg-accent-blue/10'
                        : 'border-border-subtle bg-bg-primary hover:border-border-glass'
                    }`}
                  >
                    <p className="text-sm font-semibold text-text-primary">{opt.label}</p>
                    <p className="text-xs text-text-secondary mt-1">{opt.hint}</p>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button type="button" className="flex-1" onClick={() => setStep(4)}>
                  Select AI Track
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
                  Choose your AI execution track
                </h1>
                <p className="text-sm text-text-secondary mt-1">
                  Your 30-day curriculum and daily deliverables will follow this track.
                </p>
              </div>

              <div className="space-y-3">
                {tracks.map((track) => {
                  const selected = selectedTrackId === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrackId(track.id)}
                      className={`w-full text-left rounded-control border p-4 transition-colors ${
                        selected
                          ? 'border-accent-blue bg-accent-blue/10'
                          : 'border-border-subtle bg-bg-primary hover:border-border-glass'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-base font-semibold text-text-primary">{track.name}</p>
                        {selected && <Check className="h-4 w-4 text-accent-blue shrink-0" />}
                      </div>
                      <p className="text-xs text-text-secondary mt-1">{track.description}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="secondary" onClick={() => setStep(3)}>
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button
                  type="button"
                  className="flex-1"
                  loading={submitting}
                  disabled={!selectedTrackId}
                  onClick={() => void handleFinish()}
                >
                  Start Challenge
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
