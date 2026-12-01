import React from 'react';
import { X } from 'lucide-react';
import { ALL_ICONS_CATALOG } from '../../data/brandCatalog';
import { DynamicIcon } from '../DynamicIcon';

interface BrandIconModalProps {
  isOpen: boolean;
  brandIcon: string;
  onSelectIcon: (iconName: string) => void;
  onClose: () => void;
}

export const BrandIconModal: React.FC<BrandIconModalProps> = ({
  isOpen,
  brandIcon,
  onSelectIcon,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Escolher ícone da marca"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white dark:bg-[#111113] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <h3 className="font-bold text-base text-zinc-950 dark:text-zinc-50">
            Escolhe o ícone da tua marca
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 max-h-72 overflow-y-auto p-1">
          {ALL_ICONS_CATALOG.map(({ name: iconName, label }) => {
            const isSelected = brandIcon === iconName;
            return (
              <button
                key={iconName}
                type="button"
                onClick={() => {
                  onSelectIcon(iconName);
                  onClose();
                }}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#047857] dark:border-[#10B981] bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] font-bold'
                    : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
                }`}
              >
                <DynamicIcon name={iconName} className="w-5 h-5" />
                <span className="text-[10px] truncate max-w-full">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:text-[#032217] text-white font-bold text-xs rounded-xl cursor-pointer"
          >
            Concluído
          </button>
        </div>
      </div>
    </div>
  );
};
