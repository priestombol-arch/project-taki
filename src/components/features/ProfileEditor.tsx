import { useRef, useState, type FormEvent } from 'react';
import { Camera } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { AVATAR_UPLOAD_LIMITS } from '@/lib/constants';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import type { ChallengeConfig, Profile, Track } from '@/lib/types';

interface ProfileEditorProps {
  profile: Profile;
  tracks: Track[];
  config: ChallengeConfig;
  onSave: (updates: {
    first_name: string;
    username: string;
    avatar_path?: string | null;
    selected_track_id?: string;
  }) => Promise<Profile>;
}

export function ProfileEditor({ profile, tracks, config, onSave }: ProfileEditorProps) {
  const { isDemoSession } = useAuth();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [firstName, setFirstName] = useState(profile.first_name);
  const [username, setUsername] = useState(profile.username);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [selectedTrackId, setSelectedTrackId] = useState(profile.selected_track_id);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const handleAvatarUpload = async (file: File) => {
    if (
      !AVATAR_UPLOAD_LIMITS.acceptedMimeTypes.includes(
        file.type as (typeof AVATAR_UPLOAD_LIMITS.acceptedMimeTypes)[number]
      )
    ) {
      toast.error(`Please upload ${AVATAR_UPLOAD_LIMITS.acceptedExtensionsLabel}.`);
      return;
    }
    if (file.size > AVATAR_UPLOAD_LIMITS.maxBytes) {
      toast.error('Profile picture must be 5 MB or smaller.');
      return;
    }

    setUploadingAvatar(true);
    try {
      if (isDemoSession) {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Could not read image file.'));
          reader.readAsDataURL(file);
        });
        await onSave({
          first_name: firstName,
          username,
          avatar_path: dataUrl,
        });
        toast.success('Profile picture updated (demo mode).');
        return;
      }

      if (!supabase) return;
      const ext = file.name.split('.').pop()?.toLowerCase() || 'png';
      const path = `${profile.id}/avatar-${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from('avatars')
        .upload(path, file, { contentType: file.type, upsert: true });

      if (uploadErr) throw uploadErr;

      await onSave({
        first_name: firstName,
        username,
        avatar_path: path,
      });
      toast.success('Profile picture updated.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to upload profile picture.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[a-zA-Z0-9_]{3,24}$/.test(username.trim())) {
      setUsernameError('Use 3–24 characters: letters, numbers, or underscores.');
      return;
    }
    setUsernameError(null);
    setSaving(true);
    try {
      await onSave({
        first_name: firstName,
        username,
        selected_track_id: config.allow_track_change ? selectedTrackId : undefined,
      });
      toast.success('Profile changes saved.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="space-y-5">
      <div className="flex items-center gap-4">
        <Avatar name={firstName} avatarPath={profile.avatar_path} size="xl" />
        <div className="space-y-2">
          <input
            ref={fileRef}
            type="file"
            accept={AVATAR_UPLOAD_LIMITS.acceptedMimeTypes.join(',')}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleAvatarUpload(file);
            }}
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            loading={uploadingAvatar}
            onClick={() => fileRef.current?.click()}
          >
            <Camera className="h-4 w-4" />
            Change Photo
          </Button>
          <p className="text-xs text-text-muted">{AVATAR_UPLOAD_LIMITS.acceptedExtensionsLabel}</p>
        </div>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="First name"
            type="text"
            required
            maxLength={50}
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <Input
            label="Username"
            type="text"
            required
            autoComplete="username"
            value={username}
            error={usernameError}
            onChange={(e) => {
              setUsername(e.target.value.toLowerCase());
              if (usernameError) setUsernameError(null);
            }}
          />
        </div>

        <Select
          label={`Selected AI Track ${!config.allow_track_change ? '(Locked for challenge)' : ''}`}
          value={selectedTrackId}
          disabled={!config.allow_track_change}
          onChange={(e) => setSelectedTrackId(e.target.value)}
        >
          {tracks.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </Select>

        <Button type="submit" loading={saving}>
          Save Profile Changes
        </Button>
      </form>
    </Card>
  );
}
