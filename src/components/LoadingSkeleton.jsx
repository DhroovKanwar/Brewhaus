import { cn } from '../utils/cn';

export function SkeletonLine({ className }) {
  return <div className={cn('animate-pulse rounded-full bg-espresso-700/10', className)} />;
}

export function MenuCardSkeleton() {
  return (
    <div className="card-surface overflow-hidden">
      <div className="h-48 w-full animate-pulse bg-espresso-700/10" />
      <div className="space-y-3 p-5">
        <SkeletonLine className="h-4 w-2/3" />
        <SkeletonLine className="h-3 w-full" />
        <SkeletonLine className="h-3 w-5/6" />
        <div className="flex items-center justify-between pt-2">
          <SkeletonLine className="h-5 w-16" />
          <SkeletonLine className="h-8 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6, Component = MenuCardSkeleton }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} />
      ))}
    </div>
  );
}
