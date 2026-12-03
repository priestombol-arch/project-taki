import { getAvatarPublicUrl } from '@/lib/supabase';

interface AvatarProps {
  name: string;
  avatarPath?: string | null;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeMap = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
};

export function Avatar({ name, avatarPath, size = 'md', className = '' }: AvatarProps) {
  const url = getAvatarPublicUrl(avatarPath ?? null);
  const initial = (name?.trim()[0] ?? 'T').toUpperCase();

  if (url) {
    return (
      <img
        src={url}
        alt={`${name}'s profile`}
        className={`${sizeMap[size]} rounded-full object-cover border border-border-glass shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`${name} avatar`}
      className={`${sizeMap[size]} rounded-full bg-gradient-to-br from-accent-blue to-accent-purple text-white font-semibold flex items-center justify-center border border-border-glass shrink-0 ${className}`}
    >
      {initial}
    </div>
  );
}
