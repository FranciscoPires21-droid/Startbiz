import React from 'react';

export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  testId?: string;
}

export interface TabsProps<T extends string = string> {
  items: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: 'segmented' | 'underline';
  fullWidth?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  variant = 'segmented',
  fullWidth = false,
  ariaLabel = 'Separadores',
  className = '',
}: TabsProps<T>) {
  if (variant === 'underline') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`flex items-center gap-1 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto ${className}`}
      >
        {items.map((item) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={item.testId}
              onClick={() => onChange(item.id)}
              className={`relative min-h-[40px] px-3.5 py-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'text-zinc-950 dark:text-zinc-50'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {item.badge}
                </span>
              )}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#047857] dark:bg-[#10B981]"
                />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`p-1 rounded-xl bg-zinc-100 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 ${
        fullWidth ? 'grid' : 'inline-flex flex-wrap'
      } gap-1 ${className}`}
      style={
        fullWidth
          ? { gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }
          : undefined
      }
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            data-testid={item.testId}
            onClick={() => onChange(item.id)}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap inline-flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
              active
                ? 'bg-white dark:bg-[#111113] text-zinc-950 dark:text-zinc-50 border border-zinc-200/80 dark:border-zinc-700/80 shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 border border-transparent'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span className="text-[11px] opacity-75 tabular-nums">{item.badge}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
