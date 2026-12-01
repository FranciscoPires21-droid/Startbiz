import { useCallback, useEffect, useState } from 'react';
import { AppToast } from '../components/ui/ToastBanner';

export function useToast(autoHideMs = 4800) {
  const [toast, setToast] = useState<AppToast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, autoHideMs);
    return () => window.clearTimeout(timer);
  }, [toast, autoHideMs]);

  const showToast = useCallback(
    (
      title: string,
      detail?: string,
      tone: AppToast['tone'] = 'ok',
      action?: { label: string; onAction: () => void }
    ) => {
      setToast({
        id: `toast-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title,
        detail,
        tone,
        actionLabel: action?.label,
        onAction: action?.onAction,
      });
    },
    []
  );

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  return { toast, showToast, dismissToast };
}
