import React, { useMemo, useState } from 'react';
import { ArrowRight, RefreshCw, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { AppLanguage } from '../types';
import { t } from '../i18n/translations';
import {
  generateInstantCompanyPreview,
  INSTANT_NICHES,
  InstantCompanyPreview,
} from '../utils/instantStarter';
import { DynamicIcon } from './DynamicIcon';

interface InstantStartPanelProps {
  language: AppLanguage;
  onLaunchCompany: (
    preview: InstantCompanyPreview,
    targetView: 'home' | 'brand'
  ) => void;
}

export const InstantStartPanel: React.FC<InstantStartPanelProps> = ({
  language,
  onLaunchCompany,
}) => {
  const strings = t(language);
  const [ideaInput, setIdeaInput] = useState('');
  const [selectedNicheId, setSelectedNicheId] = useState<string>('eco-shop');
  const [variationSeed, setVariationSeed] = useState<number>(0);

  const preview = useMemo(
    () =>
      generateInstantCompanyPreview(
        ideaInput,
        ideaInput.trim() ? undefined : selectedNicheId,
        variationSeed
      ),
    [ideaInput, selectedNicheId, variationSeed]
  );

  const handleGenerateRandom = () => {
    const nextSeed = variationSeed + 1;
    if (!ideaInput.trim()) {
      const nextNiche =
        INSTANT_NICHES[nextSeed % INSTANT_NICHES.length]?.id || 'eco-shop';
      setSelectedNicheId(nextNiche);
    }
    setVariationSeed(nextSeed);
  };

  return (
    <div
      data-testid="instant-start-panel"
      className="rounded-2xl border border-white/15 bg-[#0D141D]/95 backdrop-blur-md p-5 sm:p-6 shadow-2xl space-y-4 text-left"
    >
      {/* Cabeçalho direto sem badge clutter */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#3EE984] flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>{strings.instantStartBadge}</span>
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight mt-0.5">
            {strings.instantStartTitle}
          </h2>
        </div>

        <button
          type="button"
          data-testid="btn-instant-generate-example"
          onClick={handleGenerateRandom}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-semibold text-white transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#3EE984] shrink-0" />
          <span>{strings.instantGenerateBtn}</span>
        </button>
      </div>

      {/* Input de 1 linha + nichos em 1 clique */}
      <div className="space-y-2.5">
        <input
          type="text"
          data-testid="input-instant-idea"
          value={ideaInput}
          onChange={(e) => setIdeaInput(e.target.value)}
          placeholder={strings.instantIdeaPlaceholder}
          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-sm font-medium text-white placeholder:text-slate-400 focus:outline-none focus:border-[#3EE984] transition-colors"
        />

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {INSTANT_NICHES.map((niche) => {
            const active =
              !ideaInput.trim() && selectedNicheId === niche.id;
            return (
              <button
                key={niche.id}
                type="button"
                data-testid={`instant-niche-${niche.id}`}
                onClick={() => {
                  setIdeaInput('');
                  setSelectedNicheId(niche.id);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#3EE984] text-[#07130C] border-[#3EE984] font-bold'
                    : 'bg-white/[0.04] text-slate-300 border-white/10 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {niche.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pré-visualização Real Instantânea (Marca + Finanças + Post) */}
      <div
        data-testid="instant-preview-card"
        className="rounded-xl border border-white/10 bg-[#090E14] p-4 space-y-3.5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 border border-white/15"
              style={{ backgroundColor: preview.palette[0] }}
            >
              <DynamicIcon name={preview.iconName} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>{preview.businessArea}</span>
                <span aria-hidden="true">·</span>
                <span>{preview.style}</span>
              </div>
              <h3 className="text-base font-extrabold text-white truncate">
                {preview.companyName}
              </h3>
              <p className="text-xs text-slate-300 truncate">{preview.slogan}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0" aria-label="Paleta">
            {preview.palette.map((hex, i) => (
              <span
                key={i}
                className="w-4 h-4 rounded-full border border-white/25"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>

        {/* Diagnóstico financeiro imediato */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-xs tabular-nums">
          <div className="rounded-lg bg-white/[0.04] px-2.5 py-2">
            <span className="text-[11px] text-slate-400 block">Preço</span>
            <strong className="text-sm font-extrabold text-white">
              €{preview.averagePrice}
            </strong>
          </div>
          <div className="rounded-lg bg-white/[0.04] px-2.5 py-2">
            <span className="text-[11px] text-slate-400 block">Lucro/Mês</span>
            <strong className="text-sm font-extrabold text-[#3EE984] flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              €{preview.monthlyProfit.toLocaleString('pt-PT')}
            </strong>
          </div>
          <div className="rounded-lg bg-white/[0.04] px-2.5 py-2">
            <span className="text-[11px] text-slate-400 block">Equilíbrio</span>
            <strong className="text-sm font-extrabold text-white">
              {preview.breakEvenClients} clientes
            </strong>
          </div>
        </div>

        {/* Mini-plano & Post exemplo */}
        <div className="rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2.5 space-y-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#3EE984]">
            <span>Mini-Plano &amp; Post Pronto</span>
            <span className="text-slate-400">+{preview.profitMarginPercent}% margem</span>
          </div>
          <p className="text-xs text-slate-200 leading-snug">
            “{preview.sampleSocialHeadline}”
          </p>
        </div>
      </div>

      {/* CTAs de entrada sem fricção */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <button
          type="button"
          data-testid="btn-instant-launch-workspace"
          onClick={() => onLaunchCompany(preview, 'home')}
          className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#3EE984] hover:bg-[#52F094] text-[#07130C] text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <span>{strings.instantEnterWorkspace}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>

        <button
          type="button"
          data-testid="btn-instant-launch-brand"
          onClick={() => onLaunchCompany(preview, 'brand')}
          className="min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 hover:bg-white/10 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#3EE984] shrink-0" />
          <span>{strings.instantEditBrand}</span>
        </button>
      </div>
    </div>
  );
};
