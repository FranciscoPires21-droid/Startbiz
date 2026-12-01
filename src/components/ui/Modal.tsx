import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  headerLeft?: React.ReactNode;
  size?: ModalSize;
  preventClose?: boolean;
  labelledBy?: string;
  ariaLabel?: string;
  testId?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  headerLeft,
  size = 'md',
  preventClose = false,
  labelledBy,
  ariaLabel,
  testId,
  children,
  footer,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !preventClose) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, preventClose, onClose]);

  if (!isOpen) return null;

  const hasHeader = Boolean(title || headerLeft);

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-950/60 dark:bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      data-testid={testId}
      onClick={(e) => {
        if (e.target === e.currentTarget && !preventClose) {
          onClose();
        }
      }}
    >
      <div
        className={`w-full ${SIZE_CLASSES[size]} bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.18)] text-zinc-950 dark:text-zinc-50 max-h-[90vh] flex flex-col overflow-hidden`}
      >
        {hasHeader && (
          <div className="px-5 sm:px-6 py-4 border-b border-zinc-100 dark:border-zinc-800/80 flex items-start justify-between gap-3 shrink-0">
            <div className="min-w-0 flex-1">
              {headerLeft ? (
                headerLeft
              ) : (
                <>
                  {title && (
                    <h2
                      id={labelledBy}
                      className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                    >
                      {title}
                    </h2>
                  )}
                  {description && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                      {description}
                    </p>
                  )}
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={preventClose}
              aria-label="Fechar janela"
              className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/70 transition-colors cursor-pointer shrink-0 disabled:opacity-40"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="px-5 sm:px-6 py-5 overflow-y-auto flex-1">{children}</div>

        {footer && (
          <div className="px-5 sm:px-6 py-3.5 border-t border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#141417] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
