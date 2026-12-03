import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { Download, Share2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import type { Profile } from '@/lib/types';

interface ParticipationCardProps {
  profile: Profile;
  totalPoints: number;
}

export function ParticipationCard({ profile, totalPoints }: ParticipationCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [exporting, setExporting] = useState(false);

  const renderCardBlob = async (): Promise<Blob | null> => {
    if (!cardRef.current) return null;
    const bgHex =
      getComputedStyle(document.documentElement).getPropertyValue('--bg-primary').trim() ||
      '#101116';
    const canvas = await html2canvas(cardRef.current, {
      useCORS: true,
      scale: 2,
      backgroundColor: bgHex,
    });
    return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
  };

  const handleDownload = async () => {
    setExporting(true);
    try {
      const blob = await renderCardBlob();
      if (!blob) throw new Error('Could not generate card image.');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `project-taki-${profile.username}.png`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Participation card downloaded.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setExporting(false);
    }
  };

  const handleShare = async () => {
    const shareText = `I'm ${profile.first_name} and I'm participating in Project Taki with Priest.`;
    const shareUrl = `${window.location.origin}/auth`;

    try {
      if (navigator.share) {
        const blob = await renderCardBlob();
        const files =
          blob &&
          navigator.canShare?.({
            files: [new File([blob], 'project-taki.png', { type: 'image/png' })],
          })
            ? [new File([blob], 'project-taki.png', { type: 'image/png' })]
            : undefined;

        await navigator.share({
          title: 'Project Taki — 30-Day AI Execution Challenge',
          text: shareText,
          url: shareUrl,
          ...(files ? { files } : {}),
        });
      } else {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        toast.success('Share message copied to clipboard.');
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        toast.error('Could not open native share sheet.');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div
        ref={cardRef}
        className="card-share-surface rounded-card p-6 sm:p-8 shadow-elevated"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <Avatar
            name={profile.first_name}
            avatarPath={profile.avatar_path}
            size="xl"
            className="border-2 border-accent-blue/60"
          />

          <div className="space-y-2.5 flex-1">
            <Badge tone="blue">Project Taki · Dec 2–31, 2026</Badge>

            <p className="text-xl sm:text-2xl font-semibold text-text-primary leading-snug">
              &ldquo;I&apos;m {profile.first_name} and I&apos;m participating in Project Taki with
              Priest.&rdquo;
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle">
              <div className="text-xs text-text-secondary">
                Track:{' '}
                <span className="font-medium text-text-primary">
                  {profile.track?.name ?? 'AI Track'}
                </span>
                {' · '}
                <span className="font-semibold text-accent-violet tabular-nums">
                  {totalPoints} pts
                </span>
              </div>

              <span className="text-xs font-semibold text-accent-blue">
                Join Project Taki
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="primary" loading={exporting} onClick={() => void handleDownload()}>
          <Download className="h-4 w-4" />
          Download Card PNG
        </Button>
        <Button variant="secondary" onClick={() => void handleShare()}>
          <Share2 className="h-4 w-4" />
          Share Card
        </Button>
      </div>
    </div>
  );
}
