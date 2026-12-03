import { Card } from './Card';

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-control bg-white/[0.06] ${className}`}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard">
      <Card variant="mission" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2.5 flex-1">
            <Skeleton className="h-5 w-28 rounded-pill" />
            <Skeleton className="h-7 w-64" />
            <Skeleton className="h-4 w-80 max-w-full" />
          </div>
          <Skeleton className="h-11 w-44" />
        </div>
        <Skeleton className="h-2 w-full rounded-pill" />
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <Card key={i} className="p-4 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-7 w-16" />
          </Card>
        ))}
      </div>

      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <Card key={i} className="p-4 flex items-center justify-between gap-4">
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-24 rounded-pill" />
              <Skeleton className="h-5 w-72 max-w-full" />
            </div>
            <Skeleton className="h-8 w-8 rounded-control" />
          </Card>
        ))}
      </div>
    </div>
  );
}

export function TaskListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading tasks">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="p-4 flex items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex gap-2">
              <Skeleton className="h-5 w-20 rounded-pill" />
              <Skeleton className="h-5 w-24 rounded-pill" />
            </div>
            <Skeleton className="h-5 w-3/4" />
          </div>
          <Skeleton className="h-8 w-8 rounded-control" />
        </Card>
      ))}
    </div>
  );
}

export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      aria-busy="true"
      aria-label="Loading grid"
    >
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="p-4 space-y-3">
          <div className="flex justify-between gap-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-20 rounded-pill" />
          </div>
          <Skeleton className="h-5 w-4/5" />
          <Skeleton className="h-8 w-full" />
        </Card>
      ))}
    </div>
  );
}
