import React from 'react';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  compact?: boolean;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  compact = false,
  className = '',
}) => (
  <div
    className={`flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#141417] ${
      compact ? 'px-4 py-6' : 'px-6 py-10'
    } ${className}`}
  >
    {icon && (
      <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 flex items-center justify-center mb-3">
        {icon}
      </div>
    )}
    <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h4>
    {description && (
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm leading-relaxed">
        {description}
      </p>
    )}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
