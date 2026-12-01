import React from 'react';
import { Check, Copy } from 'lucide-react';
import { AdSuggestion } from '../../data/adSuggestions';

interface BrandBriefingsPanelProps {
  brandName: string;
  adSuggestions: AdSuggestion[];
  copiedAdId: number | null;
  onCopyAdPrompt: (ad: AdSuggestion) => void;
}

export const BrandBriefingsPanel: React.FC<BrandBriefingsPanelProps> = ({
  brandName,
  adSuggestions,
  copiedAdId,
  onCopyAdPrompt,
}) => {
  return (
    <div className="bg-white dark:bg-[#111113] p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
            Briefings Técnicos Fotográficos para {brandName}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Descrições de iluminação, enquadramento e branding prontas a copiar.
          </p>
        </div>
        <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          {adSuggestions.length} Briefings
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
        {adSuggestions.map((ad) => (
          <div
            key={ad.id}
            className="bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                <span className="font-bold text-[#047857] dark:text-[#10B981]">
                  {ad.category}
                </span>
                <span>{ad.format}</span>
              </div>

              <h4 className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
                {ad.title}
              </h4>

              <div className="text-[11px] text-zinc-600 dark:text-zinc-300 space-y-1 bg-white dark:bg-[#111113] p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800">
                <p>
                  <strong>Cenário:</strong> {ad.imageComposition.scene}
                </p>
                <p>
                  <strong>Luz:</strong> {ad.imageComposition.lighting}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onCopyAdPrompt(ad)}
              className="w-full py-2 px-3 bg-white dark:bg-[#111113] hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              {copiedAdId === ad.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                  <span className="text-[#047857] dark:text-[#10B981]">
                    Copiado!
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Briefing</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
