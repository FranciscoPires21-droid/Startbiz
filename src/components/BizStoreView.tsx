import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Coins,
  Palette,
  ShoppingBag,
  Sparkles,
  Lock,
} from 'lucide-react';
import {
  BizStoreBrandPreset,
  BizStoreItem,
  CompanyProfile,
  DeviceMode,
  ExperienceMode,
  StoreItemCategory,
} from '../types';
import { BIZ_STORE_ITEMS } from '../data/bizStoreItems';
import { COLOR_PRESETS } from '../data/brandTemplates';
import { DynamicIcon } from './DynamicIcon';
import { Button, Card } from './ui';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';

interface BizStoreViewProps {
  bizCoins: number;
  purchasedItemIds: string[];
  activeProfile: CompanyProfile;
  deviceMode: DeviceMode;
  experienceMode: ExperienceMode;
  onPurchaseItem: (item: BizStoreItem) => { ok: boolean; error?: string };
  onApplyBrandPreset: (preset: BizStoreBrandPreset) => void;
  onSaveTipsToNotes: (item: BizStoreItem) => void;
  onOpenCalendar?: () => void;
  onOpenProgress?: () => void;
}

type CategoryFilter = 'all' | StoreItemCategory;

export const BizStoreView: React.FC<BizStoreViewProps> = ({
  bizCoins,
  purchasedItemIds,
  activeProfile,
  deviceMode,
  experienceMode,
  onPurchaseItem,
  onApplyBrandPreset,
  onSaveTipsToNotes,
  onOpenCalendar,
  onOpenProgress,
}) => {
  const isMobile = useIsMobileViewport(deviceMode);
  const isKidsMode = experienceMode === 'kids';
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [showHowToEarn, setShowHowToEarn] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const purchasedSet = useMemo(
    () => new Set(purchasedItemIds || []),
    [purchasedItemIds]
  );

  const filteredItems = useMemo(() => {
    if (filter === 'all') return BIZ_STORE_ITEMS;
    return BIZ_STORE_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const handleBuy = (item: BizStoreItem) => {
    const res = onPurchaseItem(item);
    if (!res.ok) {
      setFeedback({
        type: 'err',
        text: res.error || 'BizCoins insuficientes para desbloquear este item.',
      });
      return;
    }
    setFeedback({
      type: 'ok',
      text: `Desbloqueado: "${item.title}"! Já podes explorar o conteúdo completo abaixo.`,
    });
    setExpandedItemId(item.id);
  };

  const categoryTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'Tudo' },
    { id: 'tips_pack', label: 'Pacotes de Dicas' },
    { id: 'brand_identity', label: 'Identidades de Marca' },
    { id: 'business_kit', label: 'Kits & Recursos' },
  ];

  return (
    <div
      data-testid="biz-store-view"
      className={`w-full mx-auto px-4 py-6 space-y-5 overflow-x-hidden ${
        isMobile ? 'max-w-md pb-24' : 'max-w-5xl sm:px-6 lg:px-8 py-7'
      }`}
    >
      {/* Cabeçalho compacto com saldo + saiba mais de como ganhar */}
      <Card padding="md" className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-400/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-amber-600 dark:text-amber-400 block">
                Recompensas &amp; Recursos
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
                Loja StartBiz
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {isKidsMode
                  ? 'Troca as tuas BizCoins por pacotes secretos e marcas prontas.'
                  : 'Desbloqueia pacotes de dicas, identidades visuais e kits práticos.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              data-testid="store-bizcoins-balance"
              className="px-4 py-2 rounded-xl bg-[#111113] border border-amber-500/40 text-white flex items-center gap-2.5 tabular-nums shadow-sm"
            >
              <Coins className="w-4.5 h-4.5 text-amber-400 shrink-0" />
              <span className="text-lg font-black text-amber-400">{bizCoins}</span>
              <span className="text-xs text-zinc-200 font-bold">BizCoins</span>
            </div>

            <button
              type="button"
              onClick={() => setShowHowToEarn((prev) => !prev)}
              aria-expanded={showHowToEarn}
              className="min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Como ganhar</span>
              {showHowToEarn ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {showHowToEarn && (
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-zinc-600 dark:text-zinc-300">
              <span className="font-semibold text-[#047857] dark:text-[#10B981]">
                · Tarefa do calendário (+10)
              </span>
              <span className="font-semibold text-[#047857] dark:text-[#10B981]">
                · Agenda essencial (+40)
              </span>
              <span className="font-semibold text-[#047857] dark:text-[#10B981]">
                · Conquistas (+15 a +100)
              </span>
            </div>

            <div className="flex items-center gap-2">
              {onOpenCalendar && (
                <Button variant="secondary" size="sm" onClick={onOpenCalendar}>
                  Calendário →
                </Button>
              )}
              {onOpenProgress && (
                <Button variant="secondary" size="sm" onClick={onOpenProgress}>
                  Conquistas →
                </Button>
              )}
            </div>
          </div>
        )}
      </Card>

      {feedback && (
        <div
          role="status"
          className={`p-3.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs underline cursor-pointer shrink-0"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Filtros compactos */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 overflow-x-auto max-w-full">
          {categoryTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`store-filter-${tab.id}`}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[44px] sm:min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#047857] text-white dark:bg-[#10B981] dark:text-[#032217]'
                    : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
          {purchasedSet.size} / {BIZ_STORE_ITEMS.length} desbloqueados
        </span>
      </div>

      {/* Lista de Itens Minimizados (expansíveis via seta / Saiba mais) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredItems.map((item) => {
          const isPurchased = purchasedSet.has(item.id);
          const canAfford = bizCoins >= item.price;
          const isExpanded = expandedItemId === item.id;
          const colorPreset = item.brandPreset
            ? COLOR_PRESETS[item.brandPreset.colors]
            : undefined;

          return (
            <Card
              key={item.id}
              data-testid={`store-card-${item.id}`}
              padding="none"
              className={`flex flex-col justify-between transition-colors ${
                isPurchased
                  ? 'border-emerald-300 dark:border-emerald-500/40'
                  : ''
              }`}
            >
              {/* Cabeçalho compacto do cartão */}
              <div className="p-4 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: item.accentColor }}
                  >
                    <DynamicIcon name={item.iconName} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block truncate">
                      {item.badge}
                    </span>
                    <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate">
                      {item.title}
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  {isPurchased ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857] dark:text-[#10B981]">
                      <Check className="w-3.5 h-3.5" />
                      <span>Ativo</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                      <Coins className="w-3.5 h-3.5" />
                      <span>{item.price}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Conteúdo aprofundado (oculto até clicar em "Saiba mais") */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-3 bg-zinc-50/50 dark:bg-[#141417]">
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>

                  {item.brandPreset && colorPreset && (
                    <div className="p-3 rounded-lg bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-zinc-950 dark:text-zinc-50 truncate">
                          {item.brandPreset.brandNameSuggestion}
                        </span>
                        <span className="text-[11px] text-zinc-500">
                          {item.brandPreset.style} · {item.brandPreset.businessArea}
                        </span>
                      </div>
                      <p className="text-[11px] italic text-zinc-600 dark:text-zinc-400">
                        &ldquo;{item.brandPreset.slogan}&rdquo;
                      </p>
                      <div className="flex items-center gap-1.5 pt-1">
                        {colorPreset.paletteColors.map((hex) => (
                          <span
                            key={hex}
                            className="w-5 h-5 rounded border border-black/10"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                        <span className="text-[11px] text-zinc-500 ml-1">
                          {colorPreset.name}
                        </span>
                      </div>
                    </div>
                  )}

                  {isPurchased && item.tipsContent && (
                    <div className="space-y-2 p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                      {item.tipsContent.map((tip) => (
                        <div key={tip.title} className="space-y-0.5">
                          <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
                            {tip.title}
                          </p>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            {tip.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {isPurchased && item.kitHighlights && (
                    <ul className="space-y-1.5 p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                      {item.kitHighlights.map((line) => (
                        <li
                          key={line}
                          className="text-[11px] text-zinc-700 dark:text-zinc-200 leading-relaxed flex items-start gap-1.5"
                        >
                          <Sparkles className="w-3 h-3 text-[#047857] dark:text-[#10B981] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Rodapé com ação direta + seta Saiba mais */}
              <div className="px-4 py-2.5 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedItemId(isExpanded ? null : item.id)}
                  aria-expanded={isExpanded}
                  className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isExpanded ? 'Minimizar' : 'Saiba mais'}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  {!isPurchased ? (
                    <Button
                      variant={canAfford ? 'primary' : 'secondary'}
                      size="sm"
                      data-testid={`btn-buy-store-${item.id}`}
                      disabled={!canAfford}
                      onClick={() => handleBuy(item)}
                      leftIcon={
                        canAfford ? (
                          <Coins className="w-3.5 h-3.5" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" />
                        )
                      }
                    >
                      {canAfford
                        ? `Desbloquear (${item.price})`
                        : `Faltam ${item.price - bizCoins}`}
                    </Button>
                  ) : (
                    <>
                      {item.brandPreset && (
                        <Button
                          variant="primary"
                          size="sm"
                          data-testid={`btn-apply-brand-${item.id}`}
                          onClick={() => {
                            onApplyBrandPreset(item.brandPreset!);
                            setFeedback({
                              type: 'ok',
                              text: `Identidade "${item.brandPreset!.brandNameSuggestion}" aplicada à tua marca (${
                                activeProfile.name.trim() || 'Nova Empresa'
                              })!`,
                            });
                          }}
                          leftIcon={<Palette className="w-3.5 h-3.5" />}
                        >
                          Aplicar na Marca
                        </Button>
                      )}
                      {(item.tipsContent || item.kitHighlights) && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            onSaveTipsToNotes(item);
                            setFeedback({
                              type: 'ok',
                              text: `"${item.title}" guardado nas Notas da empresa.`,
                            });
                          }}
                        >
                          Guardar nas Notas
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
