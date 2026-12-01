import React, { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button, Modal } from './ui';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  tone?: 'danger' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  destructive,
  tone,
  onConfirm,
  onCancel,
}) => {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);
  const isDanger = tone ? tone === 'danger' : destructive ?? true;

  useEffect(() => {
    if (!isOpen) return;
    cancelBtnRef.current?.focus();
  }, [isOpen]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      size="sm"
      labelledBy="confirm-dialog-title"
      headerLeft={
        <div className="flex items-start gap-3">
          <div
            className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
              isDanger
                ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-400'
                : 'bg-emerald-50 border-emerald-200 text-[#047857] dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-400'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h2
              id="confirm-dialog-title"
              className="text-sm sm:text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {title}
            </h2>
          </div>
        </div>
      }
      footer={
        <div className="flex items-center justify-end gap-2 w-full">
          <Button
            ref={cancelBtnRef}
            type="button"
            variant="secondary"
            size="md"
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={isDanger ? 'destructive' : 'primary'}
            size="md"
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
        {message}
      </p>
    </Modal>
  );
};
