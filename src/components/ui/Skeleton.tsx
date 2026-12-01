import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', ...props }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-lg bg-zinc-200/75 dark:bg-zinc-800/80 ${className}`}
    {...props}
  />
);

export const WorkspaceViewSkeleton: React.FC = () => (
  <div
    role="status"
    aria-label="A carregar vista"
    className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 space-y-6"
  >
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-2">
        <Skeleton className="h-3.5 w-28" />
        <Skeleton className="h-7 w-64" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <Skeleton className="h-10 w-40 rounded-lg shrink-0" />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-24 rounded-xl" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <Skeleton className="h-72 lg:col-span-2 rounded-xl" />
      <Skeleton className="h-72 rounded-xl" />
    </div>
    <span className="sr-only">A carregar módulo...</span>
  </div>
);
