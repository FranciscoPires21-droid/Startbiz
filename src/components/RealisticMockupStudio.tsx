import React, { useMemo, useState } from 'react';
import {
  Check,
  Download,
  ExternalLink,
  Heart,
  Layers,
  Maximize2,
  Moon,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  CompanyProfile,
  MockupCategoryId,
  MockupVariantConfig,
} from '../types';
import {
  analyzeBrandIdentity,
  CuratedMockupItem,
  getCuratedMockupsForBrand,
  getMockupVariationConfig,
  MOCKUP_CATEGORIES,
} from '../utils/brandMockupEngine';
import { MockupSceneRenderer } from './MockupSceneRenderer';
import {
  exportFullBrandPresentationPng,
  exportStudioMockupPng,
} from '../utils/mockupCanvasExporter';

interface RealisticMockupStudioProps {
  profile: CompanyProfile;
  currentPalette: [string, string, string, string];
  brandIcon: string;
  brandName: string;
  brandSlogan: string;
  uploadedLogoUrl?: string;
  favoriteMockupIds?: string[];
  onToggleFavorite?: (mockupId: string) => void;
  onNotify?: (msg: string, type?: 'ok' | 'err') => void;
  onDownloadCard?: () => void;
  onDownloadProduct?: () => void;
}

type StudioFilterTab = 'recommended' | 'all' | MockupCategoryId | 'favorites';

export const RealisticMockupStudio: React.FC<RealisticMockupStudioProps> = ({
  profile,
  currentPalette,
  brandIcon,
  brandName,
  brandSlogan,
  uploadedLogoUrl,
  favoriteMockupIds = [],
  onToggleFavorite,
  onNotify,
}) => {
  const [filterTab, setFilterTab] = useState<StudioFilterTab>('recommended');
  const [studioLighting, setStudioLighting] = useState<'light' | 'dark'>('light');
  const [variationMap, setVariationMap] = useState<Record<string, number>>({});
  const [selectedSpotlightId, setSelectedSpotlightId] = useState<string>('');
  const [showSpotlightSpecs, setShowSpotlightSpecs] = useState(false);
  const [lightboxMockupId, setLightboxMockupId] = useState<string | null>(null);
  const [isExportingId, setIsExportingId] = useState<string | null>(null);
  const [isExportingPresentation, setIsExportingPresentation] = useState(false);
  const [manualDownloadFallback, setManualDownloadFallback] = useState<{
    filename: string;
    dataUrl: string;
  } | null>(null);

  const analysis = useMemo(
    () =>
      analyzeBrandIdentity(profile, {
        colors: currentPalette,
        brandName,
        brandSlogan,
        brandIcon,
        uploadedLogoUrl,
      }),
    [profile, currentPalette, brandName, brandSlogan, brandIcon, uploadedLogoUrl]
  );

  const curatedMockups = useMemo(
    () => getCuratedMockupsForBrand(analysis),
    [analysis]
  );

  const filteredMockups = useMemo<CuratedMockupItem[]>(() => {
    if (filterTab === 'recommended') {
      const topRecommended = curatedMockups.filter((m) => m.isRecommended);
      return topRecommended.length >= 6
        ? topRecommended.slice(0, 12)
        : curatedMockups.slice(0, 12);
    }
    if (filterTab === 'all') {
      return curatedMockups;
    }
    if (filterTab === 'favorites') {
      return curatedMockups.filter((m) =>
        favoriteMockupIds.includes(m.template.id)
      );
    }
    return curatedMockups.filter((m) => m.template.category === filterTab);
  }, [curatedMockups, filterTab, favoriteMockupIds]);

  const activeSpotlightItem = useMemo(() => {
    const byId = curatedMockups.find(
      (item) => item.template.id === selectedSpotlightId
    );
    if (byId) return byId;
    return filteredMockups[0] || curatedMockups[0];
  }, [curatedMockups, filteredMockups, selectedSpotlightId]);

  const lightboxItem = useMemo(
    () =>
      lightboxMockupId
        ? curatedMockups.find((m) => m.template.id === lightboxMockupId) || null
        : null,
    [curatedMockups, lightboxMockupId]
  );

  const getVariantFor = (mockupId: string): MockupVariantConfig =>
    getMockupVariationConfig(variationMap[mockupId] || 0, studioLighting);

  const handleRegenerateSingle = (mockupId: string) => {
    setVariationMap((prev) => ({
      ...prev,
      [mockupId]: ((prev[mockupId] || 0) + 1) % 3,
    }));
  };

  const handleRegenerateVisibleCampaign = () => {
    setVariationMap((prev) => {
      const next = { ...prev };
      filteredMockups.forEach((item) => {
        next[item.template.id] = ((prev[item.template.id] || 0) + 1) % 3;
      });
      return next;
    });
    onNotify?.(
      'Nova composição de estúdio gerada mantendo 100% da identidade oficial.',
      'ok'
    );
  };

  const handleDownloadSingleMockup = async (item: CuratedMockupItem) => {
    setIsExportingId(item.template.id);
    setManualDownloadFallback(null);
    try {
      const variant = getVariantFor(item.template.id);
      const result = await exportStudioMockupPng(
        item.template,
        analysis,
        variant,
        studioLighting
      );
      if (result.ok) {
        onNotify?.(`Mockup "${item.template.title}" descarregado em PNG.`, 'ok');
      } else {
        if (result.dataUrl) {
          setManualDownloadFallback({
            filename: result.filename,
            dataUrl: result.dataUrl,
          });
        }
        onNotify?.(
          result.error || 'Clica no link de descarga abaixo se o navegador bloqueou o ficheiro.',
          'err'
        );
      }
    } catch {
      onNotify?.('Não foi possível exportar este mockup em PNG.', 'err');
    } finally {
      setIsExportingId(null);
    }
  };

  const handleDownloadFullPresentation = async () => {
    setIsExportingPresentation(true);
    setManualDownloadFallback(null);
    try {
      const featured = curatedMockups.slice(0, 6).map((c) => c.template);
      const variationById: Record<string, MockupVariantConfig> = {};
      featured.forEach((tpl) => {
        variationById[tpl.id] = getVariantFor(tpl.id);
      });

      const result = await exportFullBrandPresentationPng(
        analysis,
        featured,
        variationById,
        studioLighting
      );

      if (result.ok) {
        onNotify?.(
          'Apresentação completa de identidade visual exportada em PNG.',
          'ok'
        );
      } else {
        if (result.dataUrl) {
          setManualDownloadFallback({
            filename: result.filename,
            dataUrl: result.dataUrl,
          });
        }
        onNotify?.(
          result.error || 'Usa o botão de descarga manual gerado abaixo.',
          'err'
        );
      }
    } catch {
      onNotify?.('Erro ao gerar a apresentação completa em PNG.', 'err');
    } finally {
      setIsExportingPresentation(false);
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    curatedMockups.forEach((m) => {
      counts[m.template.category] = (counts[m.template.category] || 0) + 1;
    });
    return counts;
  }, [curatedMockups]);

  return (
    <div className="space-y-5" data-testid="realistic-mockup-studio">
      {/* Studio Control Header + Brand Analysis Summary */}
      <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
              Estúdio de Mockups Realistas
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Identidade oficial aplicada em suportes reais · Exportação em alta resolução num clique
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Lighting Mode Toggle */}
            <div className="inline-flex items-center bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-bold">
              <button
                type="button"
                onClick={() => setStudioLighting('light')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-colors duration-150 cursor-pointer ${
                  studioLighting === 'light'
                    ? 'bg-white text-zinc-900 shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Claro</span>
              </button>
              <button
                type="button"
                onClick={() => setStudioLighting('dark')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-colors duration-150 cursor-pointer ${
                  studioLighting === 'dark'
                    ? 'bg-zinc-900 text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-amber-300" />
                <span>Escuro</span>
              </button>
            </div>

            {/* Regenerate Visible Variations */}
            <button
              type="button"
              data-testid="btn-regenerate-campaign"
              onClick={handleRegenerateVisibleCampaign}
              className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-xs font-bold text-zinc-700 dark:text-zinc-100 flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
              <span>Gerar variação</span>
            </button>

            {/* Full Brand Presentation PNG CTA */}
            <button
              type="button"
              data-testid="btn-export-full-presentation"
              disabled={isExportingPresentation}
              onClick={handleDownloadFullPresentation}
              className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] disabled:opacity-60 text-white dark:text-[#032217] text-xs font-extrabold flex items-center gap-2 transition-colors duration-150 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {isExportingPresentation
                  ? 'A compor dossier...'
                  : 'Apresentação Completa PNG'}
              </span>
            </button>
          </div>
        </div>

        {/* Automatic Brand Analysis Strip (Unboxed structured metadata — zero pill clutter) */}
        <div className="px-4 sm:px-5 py-3 bg-zinc-50/80 dark:bg-zinc-900/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center text-xs">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Marca &amp; Setor
            </span>
            <p className="font-bold text-zinc-900 dark:text-zinc-100 mt-0.5 truncate">
              {analysis.brandName} · {analysis.sectorFocusLabel}
            </p>
          </div>

          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Estilo &amp; Tipografia
            </span>
            <p className="font-semibold text-zinc-700 dark:text-zinc-300 mt-0.5 truncate">
              {analysis.style} · {analysis.typography.label}
            </p>
          </div>

          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Personalidade
            </span>
            <p className="font-semibold text-zinc-700 dark:text-zinc-300 mt-0.5 truncate">
              {analysis.personalityTraits.join(' · ')}
            </p>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-3">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Paleta Bloqueada
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                {analysis.palette.map((hex, i) => (
                  <span
                    key={`${hex}-${i}`}
                    title={`Cor oficial ${i + 1}: ${hex}`}
                    className="w-4 h-4 rounded border border-black/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
                <span className="text-[11px] font-mono font-bold text-zinc-600 dark:text-zinc-300 ml-1 tabular-nums">
                  {analysis.palette[0]}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Download Fallback Banner */}
      {manualDownloadFallback && (
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="font-semibold text-amber-900 dark:text-amber-100">
            O ficheiro PNG está pronto para descarga direta:
          </span>
          <a
            href={manualDownloadFallback.dataUrl}
            download={manualDownloadFallback.filename}
            className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold inline-flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Descarregar {manualDownloadFallback.filename}</span>
          </a>
        </div>
      )}

      {/* Interactive Category & Curation Filter Tabs */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Categorias de Mockups"
      >
        <button
          type="button"
          role="tab"
          aria-selected={filterTab === 'recommended'}
          data-testid="tab-mockup-recommended"
          onClick={() => setFilterTab('recommended')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors duration-150 flex items-center gap-1.5 cursor-pointer border ${
            filterTab === 'recommended'
              ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-[#047857] dark:border-[#10B981]'
              : 'bg-white dark:bg-[#111113] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Recomendados ({analysis.sectorFocusLabel})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={filterTab === 'all'}
          data-testid="tab-mockup-all"
          onClick={() => setFilterTab('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors duration-150 flex items-center gap-1.5 cursor-pointer border ${
            filterTab === 'all'
              ? 'bg-zinc-900 dark:bg-[#10B981] text-white dark:text-[#032217] border-zinc-900 dark:border-[#10B981]'
              : 'bg-white dark:bg-[#111113] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="tabular-nums">Todos ({curatedMockups.length})</span>
        </button>

        {MOCKUP_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={filterTab === cat.id}
            data-testid={`tab-mockup-${cat.id}`}
            onClick={() => setFilterTab(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer border tabular-nums ${
              filterTab === cat.id
                ? 'bg-zinc-900 dark:bg-[#10B981] text-white dark:text-[#032217] border-zinc-900 dark:border-[#10B981]'
                : 'bg-white dark:bg-[#111113] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
            }`}
          >
            {cat.label} ({categoryCounts[cat.id] || 0})
          </button>
        ))}

        <button
          type="button"
          role="tab"
          aria-selected={filterTab === 'favorites'}
          data-testid="tab-mockup-favorites"
          onClick={() => setFilterTab('favorites')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors duration-150 flex items-center gap-1.5 cursor-pointer border tabular-nums ${
            filterTab === 'favorites'
              ? 'bg-rose-600 text-white border-rose-600'
              : 'bg-white dark:bg-[#111113] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              favoriteMockupIds.length > 0 ? 'fill-current text-rose-500' : ''
            } ${filterTab === 'favorites' ? 'text-white' : ''}`}
          />
          <span>Favoritos ({favoriteMockupIds.length})</span>
        </button>
      </div>

      {/* Featured Interactive Studio Spotlight */}
      {activeSpotlightItem && filteredMockups.length > 0 && (
        <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr]">
            {/* Large Photographic Stage */}
            <div className="relative h-72 sm:h-96 lg:h-[400px] bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
              <MockupSceneRenderer
                mockupId={activeSpotlightItem.template.id}
                analysis={analysis}
                variant={getVariantFor(activeSpotlightItem.template.id)}
                lighting={studioLighting}
                large
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxMockupId(activeSpotlightItem.template.id)
                }
                className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-zinc-900/85 hover:bg-zinc-900 text-white text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-xs transition-colors duration-150 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspecionar em Ecrã Grande</span>
              </button>
            </div>

            {/* Editorial Studio Specification Column */}
            <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-zinc-100 dark:border-zinc-800">
              <div className="space-y-3">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#047857] dark:text-[#10B981]">
                    Em Destaque ·{' '}
                    {
                      MOCKUP_CATEGORIES.find(
                        (c) => c.id === activeSpotlightItem.template.category
                      )?.label
                    }
                  </p>
                  <h4 className="text-xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
                    {activeSpotlightItem.template.title}
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {activeSpotlightItem.template.subtitle}
                  </p>
                </div>

                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setShowSpotlightSpecs((prev) => !prev)}
                    className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-[#047857] dark:hover:text-[#10B981] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {showSpotlightSpecs
                        ? 'Ocultar especificações técnicas ↑'
                        : 'Mais detalhes técnicos ↓'}
                    </span>
                  </button>

                  {showSpotlightSpecs && (
                    <div className="space-y-2 pt-3 text-xs">
                      <div className="flex items-start justify-between gap-4">
                        <span className="text-zinc-500 dark:text-zinc-400">
                          Relevância para o setor
                        </span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100 text-right max-w-[230px]">
                          {activeSpotlightItem.reason}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-zinc-500 dark:text-zinc-400">
                          Acabamento / Material
                        </span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100 text-right">
                          {activeSpotlightItem.template.materialSpec}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-zinc-500 dark:text-zinc-400">
                          Dimensão / Formato
                        </span>
                        <span className="font-mono font-bold text-zinc-800 dark:text-zinc-100 tabular-nums">
                          {activeSpotlightItem.template.dimensionsSpec}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-zinc-500 dark:text-zinc-400">
                          Variação de estúdio
                        </span>
                        <span className="font-semibold text-[#047857] dark:text-[#10B981]">
                          {getVariantFor(activeSpotlightItem.template.id).label}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() =>
                    handleRegenerateSingle(activeSpotlightItem.template.id)
                  }
                  className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-[#047857] dark:hover:border-[#10B981] text-xs font-bold text-zinc-700 dark:text-zinc-100 inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                  <span>Gerar variação</span>
                </button>

                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={() =>
                      onToggleFavorite(activeSpotlightItem.template.id)
                    }
                    className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 ${
                      favoriteMockupIds.includes(
                        activeSpotlightItem.template.id
                      )
                        ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300'
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-rose-300'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        favoriteMockupIds.includes(
                          activeSpotlightItem.template.id
                        )
                          ? 'fill-current'
                          : ''
                      }`}
                    />
                    <span>
                      {favoriteMockupIds.includes(
                        activeSpotlightItem.template.id
                      )
                        ? 'Nos Favoritos'
                        : 'Guardar Favorito'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={isExportingId === activeSpotlightItem.template.id}
                  onClick={() =>
                    handleDownloadSingleMockup(activeSpotlightItem)
                  }
                  className="ml-auto px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] disabled:opacity-60 text-white dark:text-[#032217] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {isExportingId === activeSpotlightItem.template.id
                      ? 'A exportar...'
                      : 'Descarregar PNG'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty Favorites State */}
      {filterTab === 'favorites' && filteredMockups.length === 0 ? (
        <div className="bg-white dark:bg-[#111113] rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-10 text-center space-y-3">
          <Heart className="w-8 h-8 text-zinc-400 mx-auto" />
          <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            Ainda não guardaste nenhum mockup nos favoritos
          </h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Clica no coração de qualquer mockup para criar a tua seleção personalizada para apresentações ou clientes.
          </p>
          <button
            type="button"
            onClick={() => setFilterTab('recommended')}
            className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#032217] text-xs font-bold cursor-pointer"
          >
            Ver Recomendados para {analysis.sectorFocusLabel}
          </button>
        </div>
      ) : (
        /* Responsive Studio Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredMockups.map((item) => {
            const { template } = item;
            const variant = getVariantFor(template.id);
            const isFav = favoriteMockupIds.includes(template.id);
            const isSpotlight = activeSpotlightItem?.template.id === template.id;
            const catLabel =
              MOCKUP_CATEGORIES.find((c) => c.id === template.category)
                ?.label || template.category;

            return (
              <article
                key={template.id}
                data-testid={`mockup-card-${template.id}`}
                className={`bg-white dark:bg-[#111113] rounded-2xl border transition-colors duration-150 overflow-hidden flex flex-col ${
                  isSpotlight
                    ? 'border-[#047857] dark:border-[#10B981] ring-1 ring-[#047857]/25 dark:ring-[#10B981]/25'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                {/* Card Top Header */}
                <div className="px-4 py-3 flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <span>{catLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#047857] dark:text-[#10B981]">
                        {variant.label}
                      </span>
                    </div>
                    <h4 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100 truncate">
                      {template.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {onToggleFavorite && (
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(template.id)}
                        aria-label={
                          isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
                        }
                        title={
                          isFav ? 'Remover dos favoritos' : 'Guardar nos favoritos'
                        }
                        className={`p-1.5 rounded-lg border transition-colors duration-150 cursor-pointer ${
                          isFav
                            ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-600'
                            : 'border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-rose-500'
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                        />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleRegenerateSingle(template.id)}
                      title="Gerar outra variação de composição"
                      className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-[#047857] dark:hover:border-[#10B981] hover:text-[#047857] dark:hover:text-[#10B981] transition-colors duration-150 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setLightboxMockupId(template.id)}
                      title="Ampliar mockup"
                      className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-[#047857] dark:hover:border-[#10B981] hover:text-[#047857] dark:hover:text-[#10B981] transition-colors duration-150 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      disabled={isExportingId === template.id}
                      onClick={() => handleDownloadSingleMockup(item)}
                      title="Descarregar este mockup em PNG"
                      className="px-2.5 py-1.5 rounded-lg bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] disabled:opacity-50 text-white dark:text-[#032217] text-[11px] font-bold inline-flex items-center gap-1 transition-colors duration-150 cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>
                        {isExportingId === template.id ? '...' : 'PNG'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Large Photographic Scene Canvas (click selects into Spotlight) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedSpotlightId(template.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSpotlightId(template.id);
                    }
                  }}
                  className="relative h-64 sm:h-72 w-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden cursor-pointer group"
                >
                  <MockupSceneRenderer
                    mockupId={template.id}
                    analysis={analysis}
                    variant={variant}
                    lighting={studioLighting}
                  />
                  <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 px-2 py-1 rounded-md bg-zinc-900/80 text-white text-[10px] font-semibold pointer-events-none">
                    {isSpotlight ? 'Em destaque acima' : 'Clicar para destacar'}
                  </div>
                </div>

                {/* Clean Technical Footer */}
                <div className="px-4 py-2.5 bg-zinc-50/70 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-zinc-600 dark:text-zinc-300 truncate">
                    {item.isRecommended ? item.reason : template.materialSpec}
                  </span>
                  <span className="font-mono text-zinc-500 dark:text-zinc-400 shrink-0 tabular-nums">
                    {template.dimensionsSpec}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Fullscreen Studio Lightbox Inspection Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Pré-visualização de ${lightboxItem.template.title}`}
        >
          <div className="w-full max-w-5xl bg-white dark:bg-[#111113] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#047857] dark:text-[#10B981]">
                  {analysis.brandName} ·{' '}
                  {
                    MOCKUP_CATEGORIES.find(
                      (c) => c.id === lightboxItem.template.category
                    )?.label
                  }
                </p>
                <h4 className="text-lg font-black text-zinc-900 dark:text-zinc-50">
                  {lightboxItem.template.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={() => setLightboxMockupId(null)}
                className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                aria-label="Fechar pré-visualização"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-[340px] sm:min-h-[460px] bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
              <MockupSceneRenderer
                mockupId={lightboxItem.template.id}
                analysis={analysis}
                variant={getVariantFor(lightboxItem.template.id)}
                lighting={studioLighting}
                large
              />
            </div>

            <div className="px-5 py-4 bg-zinc-50 dark:bg-zinc-900/70 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-zinc-600 dark:text-zinc-300 space-y-0.5">
                <p className="font-bold text-zinc-900 dark:text-zinc-100">
                  {lightboxItem.template.materialSpec} ·{' '}
                  {lightboxItem.template.dimensionsSpec}
                </p>
                <p>{lightboxItem.reason}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Direct Variation Selector */}
                <div className="inline-flex items-center gap-1 bg-white dark:bg-zinc-800 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-bold">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400 mx-1.5" />
                  {[0, 1, 2].map((idx) => {
                    const currentIdx =
                      (variationMap[lightboxItem.template.id] || 0) % 3;
                    const vConf = getMockupVariationConfig(idx, studioLighting);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setVariationMap((prev) => ({
                            ...prev,
                            [lightboxItem.template.id]: idx,
                          }))
                        }
                        className={`px-2.5 py-1 rounded-lg transition-colors duration-150 cursor-pointer ${
                          currentIdx === idx
                            ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217]'
                            : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                        }`}
                      >
                        {vConf.label}
                      </button>
                    );
                  })}
                </div>

                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={() =>
                      onToggleFavorite(lightboxItem.template.id)
                    }
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                      favoriteMockupIds.includes(lightboxItem.template.id)
                        ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-600'
                        : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        favoriteMockupIds.includes(lightboxItem.template.id)
                          ? 'fill-current'
                          : ''
                      }`}
                    />
                    <span>Favorito</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={isExportingId === lightboxItem.template.id}
                  onClick={() => handleDownloadSingleMockup(lightboxItem)}
                  className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isExportingId === lightboxItem.template.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>Descarregar Mockup PNG</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
