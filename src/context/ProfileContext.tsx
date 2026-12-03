import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { supabase } from '@/lib/supabase';
import { CHALLENGE_DEFAULTS } from '@/lib/constants';
import { DEMO_TRACKS, getDemoProfile, saveDemoProfile } from '@/lib/demoAuth';
import { useAuth } from '@/hooks/useAuth';
import type {
  ChallengeConfig,
  DailyTimeCommitment,
  Profile,
  SkillLevel,
  Track,
} from '@/lib/types';

interface OnboardingInput {
  first_name: string;
  username: string;
  selected_track_id: string;
  skill_level: SkillLevel;
  daily_time_commitment: DailyTimeCommitment;
}

interface ProfileUpdateInput {
  first_name?: string;
  username?: string;
  avatar_path?: string | null;
  selected_track_id?: string;
}

interface ProfileContextValue {
  profile: Profile | null;
  tracks: Track[];
  config: ChallengeConfig;
  isAdmin: boolean;
  loading: boolean;
  error: string | null;
  refreshProfile: () => Promise<void>;
  createProfile: (input: OnboardingInput) => Promise<Profile>;
  updateProfile: (input: ProfileUpdateInput) => Promise<Profile>;
}

const DEFAULT_CONFIG: ChallengeConfig = {
  id: 1,
  start_date: CHALLENGE_DEFAULTS.startDate,
  total_days: CHALLENGE_DEFAULTS.totalDays,
  canonical_timezone: CHALLENGE_DEFAULTS.canonicalTimezone,
  evidence_policy: CHALLENGE_DEFAULTS.evidencePolicy,
  streak_rule: CHALLENGE_DEFAULTS.streakRule,
  allow_track_change: false,
  points_per_task: CHALLENGE_DEFAULTS.pointsPerTask,
};

export const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading, isDemoSession } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [config, setConfig] = useState<ChallengeConfig>(DEFAULT_CONFIG);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    if (!supabase) {
      if (isDemoSession) {
        setTracks(DEMO_TRACKS);
        setProfile(getDemoProfile(DEMO_TRACKS));
        setIsAdmin(false);
      } else {
        setProfile(null);
        setIsAdmin(false);
      }
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [tracksRes, configRes, profileRes, roleRes] = await Promise.all([
        supabase.from('tracks').select('*').eq('is_active', true).order('name'),
        supabase.from('challenge_config').select('*').eq('id', 1).maybeSingle(),
        supabase
          .from('profiles')
          .select('*, track:tracks(*)')
          .eq('id', user.id)
          .maybeSingle(),
        supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .maybeSingle(),
      ]);

      const dbTracks = (tracksRes.data ?? []) as Track[];
      const resolvedTracks =
        dbTracks.length > 0 ? dbTracks : isDemoSession ? DEMO_TRACKS : [];

      if (tracksRes.error && !isDemoSession) throw tracksRes.error;
      setTracks(resolvedTracks);

      if (configRes.data) {
        setConfig(configRes.data as ChallengeConfig);
      }

      if (profileRes.error && !isDemoSession) throw profileRes.error;

      const resolvedProfile =
        (profileRes.data as Profile | null) ??
        (isDemoSession ? getDemoProfile(resolvedTracks) : null);

      setProfile(resolvedProfile);
      setIsAdmin(roleRes.data?.role === 'admin');
    } catch (err) {
      if (isDemoSession) {
        setTracks(DEMO_TRACKS);
        setProfile(getDemoProfile(DEMO_TRACKS));
        setIsAdmin(false);
      } else {
        const msg = err instanceof Error ? err.message : 'Failed to load profile.';
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }, [user, isDemoSession]);

  useEffect(() => {
    if (authLoading) return;
    void loadData();
  }, [authLoading, loadData]);

  const createProfile = async (input: OnboardingInput): Promise<Profile> => {
    if (!supabase || !user) {
      throw new Error('Authentication required to complete onboarding.');
    }

    const normalizedUsername = input.username.trim().toLowerCase();
    const { data, error: insertError } = await supabase
      .from('profiles')
      .insert({
        id: user.id,
        first_name: input.first_name.trim(),
        username: normalizedUsername,
        selected_track_id: input.selected_track_id,
        skill_level: input.skill_level,
        daily_time_commitment: input.daily_time_commitment,
      })
      .select('*, track:tracks(*)')
      .single();

    if (insertError) {
      if (insertError.code === '23505') {
        throw new Error('That username is already taken. Please choose another.');
      }
      throw insertError;
    }

    const created = data as Profile;
    setProfile(created);
    return created;
  };

  const updateProfile = async (input: ProfileUpdateInput): Promise<Profile> => {
    if (!user) {
      throw new Error('Authentication required to update profile.');
    }

    if (isDemoSession && profile) {
      const nextTrack =
        input.selected_track_id !== undefined
          ? tracks.find((t) => t.id === input.selected_track_id) ?? profile.track
          : profile.track;
      const updatedDemo: Profile = {
        ...profile,
        ...(input.first_name !== undefined ? { first_name: input.first_name.trim() } : {}),
        ...(input.username !== undefined ? { username: input.username.trim().toLowerCase() } : {}),
        ...(input.avatar_path !== undefined ? { avatar_path: input.avatar_path } : {}),
        ...(input.selected_track_id !== undefined
          ? { selected_track_id: input.selected_track_id, track: nextTrack }
          : {}),
        updated_at: new Date().toISOString(),
      };
      saveDemoProfile(updatedDemo);
      setProfile(updatedDemo);
      return updatedDemo;
    }

    if (!supabase) {
      throw new Error('Authentication required to update profile.');
    }

    const payload: Record<string, unknown> = {};
    if (input.first_name !== undefined) payload.first_name = input.first_name.trim();
    if (input.username !== undefined) payload.username = input.username.trim().toLowerCase();
    if (input.avatar_path !== undefined) payload.avatar_path = input.avatar_path;
    if (input.selected_track_id !== undefined) {
      payload.selected_track_id = input.selected_track_id;
    }

    const { data, error: updateError } = await supabase
      .from('profiles')
      .update(payload)
      .eq('id', user.id)
      .select('*, track:tracks(*)')
      .single();

    if (updateError) {
      if (updateError.code === '23505') {
        throw new Error('That username is already taken.');
      }
      throw updateError;
    }

    const updated = data as Profile;
    setProfile(updated);
    return updated;
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        tracks,
        config,
        isAdmin,
        loading,
        error,
        refreshProfile: loadData,
        createProfile,
        updateProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}
