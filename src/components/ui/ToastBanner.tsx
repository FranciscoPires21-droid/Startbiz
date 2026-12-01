import React from 'react';
import { AlertTriangle, Award, CheckCircle2, RefreshCw, X } from 'lucide-react';

export interface AppToast {
  id: string;
  title: string;
  detail?: string;
  tone: 'ok' | 'err' | 'achievement';
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastBannerProps {
  toast: AppToast | null;
  onDismiss: () => void;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  return (
    <div
      role={toast.tone === 'err' ? 'alert' : 'status'}
      className="print:hidden fixed top-20 right-4 z-50 max-w-sm w-[calc(100%-2rem)] bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] p-3.5 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div
        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
          toast.tone === 'achievement'
            ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/15 dark:border-amber-500/30 dark:text-amber-300'
            : toast.tone === 'err'
            ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-300'
            : 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300'
        }`}
      >
        {toast.tone === 'achievement' ? (
          <Award className="w-4 h-4" />
        ) : toast.tone === 'err' ? (
          <AlertTriangle className="w-4 h-4" />
        ) : (
          <CheckCircle2 className="w-4 h-4" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
          {toast.title}
        </p>
        {toast.detail && (
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
            {toast.detail}
          </p>
        )}
        {toast.actionLabel && toast.onAction && (
          <button
            type="button"
            onClick={toast.onAction}
            className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#047857] dark:text-[#34D399] hover:underline cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{toast.actionLabel}</span>
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Fechar notificação"
        className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
