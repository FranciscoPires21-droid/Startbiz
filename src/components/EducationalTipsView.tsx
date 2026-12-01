import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowRight,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Circle,
  Lightbulb,
  Search,
  TrendingUp,
  Layers,
  Megaphone,
  DollarSign,
} from 'lucide-react';
import { AppLanguage, DeviceMode, TipCategory } from '../types';
import { ALL_TIPS, CATEGORIES_META } from '../data/tipsData';
import { DynamicIcon } from './DynamicIcon';
import { t } from '../i18n/translations';
import { Badge, Button, Card, EmptyState, Input } from './ui';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';

interface EducationalTipsViewProps {
  language?: AppLanguage;
  deviceMode?: DeviceMode;
}

const SPOTLIGHT_CATEGORIES: {
  id: TipCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'financas', label: 'Finanças', icon: DollarSign },
  { id: 'marketing', label: 'Marketing', icon: Megaphone },
  { id: 'organizacao', label: 'Gestão', icon: Layers },
  { id: 'vendas', label: 'Crescimento', icon: TrendingUp },
];

export const EducationalTipsView = ({
  language = 'pt',
  deviceMode = 'desktop',
}: EducationalTipsViewProps) => {
  const strings = t(language);
  const isMobile = useIsMobileViewport(deviceMode);
  const listRef = useRef<HTMLDivElement | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<TipCategory | 'todas'>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [expandedTipIds, setExpandedTipIds] = useState<Record<number, boolean>>({});
  const [completedTips, setCompletedTips] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('cria_empresa_completed_tips');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cria_empresa_completed_tips', JSON.stringify(completedTips));
    } catch (err) {
      console.error(err);
    }
  }, [completedTips]);

  const toggleTip = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedTips((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Dica do dia determinística baseada no dia do ano
  const { tipOfTheDay, todayBadge } = useMemo(() => {
    const now = new Date();
    const dayIndex =
      Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000) %
      ALL_TIPS.length;
    const formatted = now
      .toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' })
      .replace('.', '')
      .toUpperCase();
    return {
      tipOfTheDay: ALL_TIPS[dayIndex] || ALL_TIPS[0],
      todayBadge: formatted,
    };
  }, []);

  const filteredTips = ALL_TIPS.filter((tip) => {
    const matchesCat = selectedCategory === 'todas' || tip.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      tip.title.toLowerCase().includes(q) ||
      tip.description.toLowerCase().includes(q) ||
      tip.actionableStep.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const completedCount = Object.values(completedTips).filter(Boolean).length;
  const totalTips = ALL_TIPS.length;

  const scrollToList = () => {
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className={`w-full mx-auto px-4 py-6 space-y-6 overflow-x-hidden ${
        isMobile ? 'max-w-md pb-24' : 'max-w-6xl sm:px-6 lg:px-8 py-7'
      }`}
    >
      {/* Editorial Hero + Featured "Dica do dia" Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 space-y-3.5">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold tracking-wide text-[#047857] dark:text-[#10B981] block tabular-nums">
              {strings.tipsTitle} · {completedCount}/{totalTips} {strings.tipsApplied}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight leading-[1.12]">
              Conselhos práticos para o teu negócio.
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Clica em qualquer dica para abrir a explicação completa e o passo prático.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => {
                setSelectedCategory('todas');
                scrollToList();
              }}
            >
              Ver todas as dicas
            </Button>
          </div>
        </div>

        {/* Cartão Destacado: Dica do Dia */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-emerald-200/80 dark:border-zinc-800 bg-gradient-to-br from-emerald-50/70 via-white to-zinc-50 dark:from-[#101C18] dark:via-[#111113] dark:to-[#18181B] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] text-xs font-semibold">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Dica do dia</span>
              </span>
              <span className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                {todayBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-8 space-y-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight leading-snug">
                  {tipOfTheDay.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {tipOfTheDay.description}
                </p>
                <p className="text-xs font-medium text-[#047857] dark:text-[#34D399] pt-0.5">
                  {strings.tipsAction} {tipOfTheDay.actionableStep}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex sm:col-span-4 items-end justify-end pr-1"
              >
                <svg viewBox="0 0 120 88" className="w-24 h-18" fill="none">
                  <rect
                    x="14"
                    y="56"
                    width="22"
                    height="24"
                    rx="5"
                    className="fill-emerald-200 dark:fill-emerald-900/70"
                  />
                  <rect
                    x="46"
                    y="40"
                    width="22"
                    height="40"
                    rx="5"
                    className="fill-emerald-400 dark:fill-emerald-700"
                  />
                  <rect
                    x="78"
                    y="24"
                    width="22"
                    height="56"
                    rx="5"
                    className="fill-[#047857] dark:fill-[#10B981]"
                  />
                  <path
                    d="M16 42 C 42 36, 68 24, 92 8"
                    stroke="#047857"
                    className="dark:stroke-[#34D399]"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M82 7 H94 V19"
                    stroke="#047857"
                    className="dark:stroke-[#34D399]"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Cartões Rápidos de Categorias Principais */}
      {!isMobile && (
        <section aria-label="Categorias principais" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {SPOTLIGHT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(active ? 'todas' : cat.id);
                  scrollToList();
                }}
                className={`p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-50/70 border-[#047857] dark:bg-emerald-500/10 dark:border-[#10B981]'
                    : 'bg-white dark:bg-[#111113] border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {cat.label}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              </button>
            );
          })}
        </section>
      )}

      {/* Pesquisa + toggle compacto de categorias */}
      <div ref={listRef} className="space-y-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="flex-1">
            <Input
              id="input-search-tips"
              type="text"
              placeholder={strings.tipsSearchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>

          <button
            type="button"
            onClick={() => setShowAllCategories((prev) => !prev)}
            aria-expanded={showAllCategories}
            className="min-h-[40px] px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center justify-between gap-2 cursor-pointer shrink-0"
          >
            <span>
              {selectedCategory === 'todas'
                ? `${strings.tipsAll} (${totalTips})`
                : CATEGORIES_META.find((c) => c.id === selectedCategory)?.title || 'Categoria'}
            </span>
            {showAllCategories ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
            {filteredTips.length} {filteredTips.length === 1 ? 'dica' : 'dicas'}
          </span>
        </div>

        {showAllCategories && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedCategory('todas')}
              className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                selectedCategory === 'todas'
                  ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217] dark:border-[#10B981]'
                  : 'bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {strings.tipsAll} ({totalTips})
            </button>

            {CATEGORIES_META.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  id={`tab-tips-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217] dark:border-[#10B981]'
                      : 'bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <DynamicIcon name={cat.icon} className="w-3.5 h-3.5 shrink-0" />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lista de Dicas Minimizada (cada cartão expande ao clicar em Saiba mais / seta) */}
      {filteredTips.length === 0 ? (
        <EmptyState
          icon={<Search className="w-5 h-5" />}
          title="Nenhuma dica encontrada"
          description="Tenta ajustar os termos de pesquisa ou selecionar outra categoria."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todas');
              }}
            >
              Limpar filtros
            </Button>
          }
        />
      ) : (
        <div
          className={`grid gap-3 ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {filteredTips.map((tip) => {
            const isDone = Boolean(completedTips[tip.id]);
            const isExpanded = Boolean(expandedTipIds[tip.id]);

            return (
              <Card
                key={tip.id}
                id={`tip-card-${tip.id}`}
                padding="none"
                className={`overflow-hidden transition-colors ${
                  isDone
                    ? 'border-emerald-300 dark:border-emerald-500/50 bg-emerald-50/20 dark:bg-emerald-500/5'
                    : ''
                }`}
              >
                {/* Linha compacta visível por defeito */}
                <div className="p-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedTipIds((prev) => ({ ...prev, [tip.id]: !isExpanded }))
                    }
                    aria-expanded={isExpanded}
                    className="flex-1 min-w-0 text-left space-y-1 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                      <span>#{String(tip.tipNumber).padStart(2, '0')} · {tip.categoryTitle}</span>
                      {isDone && <Badge variant="accent">Aplicada</Badge>}
                    </div>
                    <h3
                      className={`text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug truncate ${
                        isDone ? 'line-through opacity-65' : ''
                      }`}
                    >
                      {tip.title}
                    </h3>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => toggleTip(tip.id, e)}
                      aria-label={isDone ? 'Marcar como pendente' : 'Marcar como aplicada'}
                      className={`min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 flex items-center justify-center p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isDone
                          ? 'text-[#047857] dark:text-[#10B981]'
                          : 'text-zinc-300 dark:text-zinc-600 hover:text-zinc-500'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Circle className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTipIds((prev) => ({ ...prev, [tip.id]: !isExpanded }))
                      }
                      aria-label={isExpanded ? 'Minimizar dica' : 'Saiba mais'}
                      className="min-h-[44px] sm:min-h-[32px] px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Menos' : 'Saiba mais'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Conteúdo aprofundado ao clicar em Saiba mais */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2.5 bg-zinc-50/60 dark:bg-[#141417]">
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {tip.description}
                    </p>
                    <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed">
                      <span className="font-semibold text-[#047857] dark:text-[#34D399]">
                        {strings.tipsAction}{' '}
                      </span>
                      <span>{tip.actionableStep}</span>
                    </p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
