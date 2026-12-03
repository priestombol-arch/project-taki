import { ExternalLink, PlaySquare } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { Resource } from '@/lib/types';

interface ResourceCardProps {
  resource: Resource;
  trackName?: string;
}

const resourceTypeLabel: Record<string, string> = {
  youtube_search: 'Video Tutorial',
  documentation: 'Documentation',
  tool_guide: 'Tool Guide',
  example: 'Example',
};

export function ResourceCard({ resource, trackName }: ResourceCardProps) {
  return (
    <Card className="p-5 flex flex-col justify-between gap-4 hover:border-border-glass">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={resource.track_id ? 'purple' : 'blue'}>
            {trackName ?? 'Shared Resource'}
          </Badge>
          <Badge tone="neutral">
            {resourceTypeLabel[resource.resource_type] ?? resource.topic}
          </Badge>
        </div>

        <h3 className="text-base font-semibold text-text-primary leading-snug flex items-start gap-2">
          <PlaySquare className="h-4 w-4 text-accent-blue shrink-0 mt-1" />
          <span>{resource.title}</span>
        </h3>

        {resource.description && (
          <p className="text-sm text-text-secondary leading-relaxed">
            {resource.description}
          </p>
        )}
      </div>

      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-control bg-bg-elevated hover:bg-accent-blue/15 border border-border-glass hover:border-accent-blue/40 px-3.5 py-2 text-xs font-medium text-text-primary transition-colors min-h-[40px]"
      >
        Open Resource
        <ExternalLink className="h-3.5 w-3.5 text-accent-blue" />
      </a>
    </Card>
  );
}
