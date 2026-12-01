import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { AppView, CompanyProfile } from '../types';
import { useMicroWins } from '../hooks/useMicroWins';

interface MicroWinStripProps {
  profile: CompanyProfile;
  currentView?: AppView;
  onNavigate?: (view: AppView) => void;
  stepCompletedHint?: string;
}

export const MicroWinStrip: React.FC<MicroWinStripProps> = ({
  profile,
  currentView,
  onNavigate,
  stepCompletedHint,
}) => {
  const { journey, activeStep, nextAfterCurrent } = useMicroWins(
    profile,
    currentView
  );
  const nextTarget =
    currentView && currentView !== 'home'
      ? nextAfterCurrent
      : journey.currentStep;

  return (
    <div
      data-testid="micro-win-strip"
      className="rounded-xl border border-emerald-200/80 dark:border-emerald-500/30 bg-white dark:bg-[#111113] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
    >
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold tracking-tight text-zinc-950 dark:text-white">
            {activeStep.completed ? (
              <CheckCircle2 className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
            ) : (
              <Sparkles className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
            )}
            <span>
              {activeStep.completed
                ? `${activeStep.label} concluída`
                : `Passo ${activeStep.order}/${journey.totalCount}: ${activeStep.label}`}
            </span>
          </span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
            ·
          </span>
          <span className="text-xs font-bold text-[#047857] dark:text-[#10B981] tabular-nums">
            {journey.completedCount}/{journey.totalCount} etapas ({journey.percent}%)
          </span>
          {stepCompletedHint && (
            <>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                ·
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {stepCompletedHint}
              </span>
            </>
          )}
        </div>

        <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#047857] dark:bg-[#10B981] transition-[width] duration-200 ease-out"
            style={{ width: `${Math.max(6, journey.percent)}%` }}
          />
        </div>
      </div>

      {onNavigate && nextTarget && nextTarget.targetView !== currentView && (
        <button
          type="button"
          data-testid="btn-next-micro-win"
          onClick={() => onNavigate(nextTarget.targetView)}
          className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
        >
          <span>Próxima micro-vitória: {nextTarget.label}</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      )}
    </div>
  );
};
