import React from 'react';
import { Monitor, Calendar, MousePointerClick, Download } from 'lucide-react';
import { AppLanguage, DeviceMode } from '../types';
import { t } from '../i18n/translations';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';

interface TutorialViewProps {
  language: AppLanguage;
  deviceMode: DeviceMode;
}

const STEP_ICONS = [Monitor, Calendar, MousePointerClick, Download];

export const TutorialView: React.FC<TutorialViewProps> = ({
  language,
  deviceMode,
}) => {
  const strings = t(language);
  const isMobile = useIsMobileViewport(deviceMode);

  return (
    <div
      className={`w-full mx-auto px-4 py-6 space-y-6 overflow-x-hidden ${
        isMobile ? 'max-w-md pb-24' : 'max-w-4xl sm:px-6 lg:px-8 py-8'
      }`}
    >
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {strings.tutorialTitle}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 mt-0.5">
          {strings.tutorialSubtitle}
        </p>
      </div>

      <div
        className={`grid gap-4 ${
          isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
        }`}
      >
        {strings.tutorialSteps.map((step, idx) => {
          const Icon = STEP_ICONS[idx] || Calendar;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-[#0D1B3A] rounded-2xl border border-slate-200 dark:border-[#1E3461] p-5 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#E6F9EE] dark:bg-emerald-500/15 border border-[#BCEFD2] dark:border-emerald-500/30 text-[#0B874B] dark:text-[#3EE984] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
