import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Download,
  Edit3,
  Lightbulb,
} from 'lucide-react';
import { CompanyProfile } from '../../types';
import { BrandLogoRenderer } from '../BrandLogoRenderer';
import { RealisticMockupStudio } from '../RealisticMockupStudio';
import { BrandStyleTheme } from './brandStyleTheme';

interface BrandLogoPreviewPanelProps {
  profile: CompanyProfile;
  brandName: string;
  brandSlogan: string;
  brandIcon: string;
  currentPalette: [string, string, string, string];
  currentLabels: string[];
  styleTheme: BrandStyleTheme;
  isDownloadModalOpen: boolean;
  setIsDownloadModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  copiedCode: string | null;
  onCopyHex: (code: string) => void;
  onUpdateFavorites: (nextFavs: string[], added: boolean) => void;
  onNotify: (msg: string, type?: 'ok' | 'err') => void;
  onDownloadLogoPng: () => void;
  onDownloadSocialPostPng: () => void;
  onDownloadBusinessCardPng: () => void;
  onDownloadProductMockupPng: () => void;
  onDownloadAllPng: () => void;
  onDownloadBrandKitTxt: () => void;
}

export const BrandLogoPreviewPanel: React.FC<BrandLogoPreviewPanelProps> = ({
  profile,
  brandName,
  brandSlogan,
  brandIcon,
  currentPalette,
  currentLabels,
  styleTheme,
  isDownloadModalOpen,
  setIsDownloadModalOpen,
  copiedCode,
  onCopyHex,
  onUpdateFavorites,
  onNotify,
  onDownloadLogoPng,
  onDownloadSocialPostPng,
  onDownloadBusinessCardPng,
  onDownloadProductMockupPng,
  onDownloadAllPng,
  onDownloadBrandKitTxt,
}) => {
  const { brand } = profile;
  const [showSpecsDrawer, setShowSpecsDrawer] = useState(false);

  return (
    <div className="flex-1 w-full space-y-5 min-w-0">
      {/* Header da Área de Pré-Visualização */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
            Pré-visualização da identidade
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Atualização ao vivo no logótipo, cores e mockups da marca.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#047857] dark:text-[#10B981] flex items-center gap-1">
            <Check className="w-4 h-4 shrink-0" />
            <span>Guardada</span>
          </span>

          <button
            type="button"
            onClick={() => {
              document.getElementById('brand-name-input')?.focus();
            }}
            className="min-h-[36px] px-3 py-1.5 bg-white dark:bg-[#111113] hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Editar</span>
          </button>

          <div className="relative">
            <button
              type="button"
              id="btn-download-brandkit-dropdown"
              onClick={() => setIsDownloadModalOpen((prev) => !prev)}
              className="min-h-[36px] px-3.5 py-1.5 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Descarregar identidade (PNG)</span>
              <ChevronRight
                className={`w-3.5 h-3.5 transition-transform ${
                  isDownloadModalOpen ? 'rotate-90' : ''
                }`}
              />
            </button>

            {isDownloadModalOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-[#111113] rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-2 z-30">
                <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800">
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-50">
                    Exportar Ficheiros PNG
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Gera imagens reais prontas a usar
                  </p>
                </div>
                <div className="p-1 space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      onDownloadAllPng();
                      setIsDownloadModalOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-bold text-[#047857] dark:text-[#10B981] hover:bg-emerald-50 dark:hover:bg-emerald-500/15 rounded-lg flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <span>Descarregar Todo o Kit (PNG)</span>
                    <span className="text-[10px] font-mono">Completo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onDownloadLogoPng();
                      setIsDownloadModalOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors"
                  >
                    Logo Oficial em Alta Definição (PNG)
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onDownloadSocialPostPng();
                      setIsDownloadModalOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors"
                  >
                    Post Instagram 1080×1080 (PNG)
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onDownloadBusinessCardPng();
                      setIsDownloadModalOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors"
                  >
                    Cartão de Visita Duplo (PNG)
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onDownloadProductMockupPng();
                      setIsDownloadModalOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors"
                  >
                    Mockup de Produto / Tote Bag (PNG)
                  </button>

                  <div className="border-t border-zinc-100 dark:border-zinc-800 my-1 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onDownloadBrandKitTxt();
                        setIsDownloadModalOpen(false);
                      }}
                      className="w-full px-3 py-1.5 text-left text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors"
                    >
                      Manual de Identidade (.txt)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Linha 1: Cartão Hero Principal + Logo Alternativo & Ícone */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div
          className={`md:col-span-8 relative flex flex-col items-center justify-center text-center transition-all min-h-[260px] ${styleTheme.heroCard}`}
          style={{
            backgroundColor:
              brand.style === 'Minimalista'
                ? '#FFFFFF'
                : currentPalette[3] || '#ECFDF5',
            borderColor:
              brand.style === 'Jovem'
                ? '#09090B'
                : `${currentPalette[2]}40`,
          }}
        >
          <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
            <span className={styleTheme.cardBadge}>{styleTheme.heroTag}</span>
            <button
              type="button"
              onClick={onDownloadLogoPng}
              title="Descarregar Logo Oficial em PNG"
              className="px-2.5 py-1 bg-white/95 hover:bg-white text-zinc-800 text-[11px] font-bold rounded-lg border border-zinc-200 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Download className="w-3 h-3 text-[#047857]" />
              <span>PNG</span>
            </button>
          </div>

          <div
            className={styleTheme.iconContainer}
            style={{ color: styleTheme.iconColor }}
          >
            <BrandLogoRenderer
              logoUrl={brand.uploadedLogoUrl}
              iconName={brandIcon}
              brandName={brandName}
              size="lg"
              color={styleTheme.iconColor}
              style={brand.style}
            />
          </div>

          <h3
            className={styleTheme.nameFont}
            style={{
              color:
                brand.style === 'Minimalista'
                  ? '#09090B'
                  : currentPalette[0] || '#047857',
            }}
          >
            {brandName}
          </h3>

          <p
            className={styleTheme.sloganFont}
            style={
              brand.style === 'Jovem'
                ? {}
                : {
                    color:
                      brand.style === 'Minimalista'
                        ? '#71717A'
                        : currentPalette[0] || '#047857',
                  }
            }
          >
            {brandSlogan}
          </p>

          <div className="flex items-center gap-2 mt-5">
            {currentPalette.map((hex, i) => (
              <span
                key={i}
                className={`w-3.5 h-3.5 rounded-full border border-white/80 ${
                  brand.style === 'Minimalista' ? 'rounded-none w-3 h-3' : ''
                }`}
                style={{ backgroundColor: hex }}
                title={`${currentLabels[i]}: ${hex}`}
              />
            ))}
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-4">
          <div className="flex-1 bg-white dark:bg-[#111113] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-zinc-800 dark:text-zinc-100">
                Logo alternativo
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">
                Horizontal
              </span>
            </div>
            <div className="py-3 flex items-center justify-center gap-2.5 bg-zinc-50 dark:bg-white rounded-xl my-2 px-2">
              <BrandLogoRenderer
                logoUrl={brand.uploadedLogoUrl}
                iconName={brandIcon}
                brandName={brandName}
                size="sm"
                color={currentPalette[0] || '#047857'}
              />
              <span
                className={styleTheme.altLogoFont}
                style={{ color: currentPalette[0] || '#047857' }}
              >
                {brandName}
              </span>
            </div>
            <div className="text-[11px] text-zinc-400 text-center">
              Websites e cabeçalhos
            </div>
          </div>

          <div className="flex-1 bg-white dark:bg-[#111113] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-100">
                Ícone / Favicon
              </span>
              <button
                type="button"
                onClick={onDownloadLogoPng}
                className="text-[11px] text-[#047857] dark:text-[#10B981] font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span>PNG</span>
              </button>
            </div>
            <div className="py-2 flex items-center justify-center">
              <div
                className={`w-12 h-12 flex items-center justify-center text-white ${styleTheme.appIconShape}`}
                style={{ backgroundColor: currentPalette[0] || '#047857' }}
              >
                <BrandLogoRenderer
                  logoUrl={brand.uploadedLogoUrl}
                  iconName={brandIcon}
                  brandName={brandName}
                  size="md"
                  color="#FFFFFF"
                />
              </div>
            </div>
            <div className="text-[11px] text-zinc-400 text-center">
              Avatar social &amp; favicon
            </div>
          </div>
        </div>
      </div>

      {/* Linha 2: Estúdio de Mockups Realistas */}
      <RealisticMockupStudio
        profile={profile}
        currentPalette={currentPalette}
        brandIcon={brandIcon}
        brandName={brandName}
        brandSlogan={brandSlogan}
        uploadedLogoUrl={brand.uploadedLogoUrl}
        favoriteMockupIds={brand.favoriteMockupIds || []}
        onToggleFavorite={(mockupId) => {
          const currentFavs = brand.favoriteMockupIds || [];
          const exists = currentFavs.includes(mockupId);
          const nextFavs = exists
            ? currentFavs.filter((id) => id !== mockupId)
            : [...currentFavs, mockupId];
          onUpdateFavorites(nextFavs, !exists);
        }}
        onNotify={onNotify}
        onDownloadCard={onDownloadBusinessCardPng}
        onDownloadProduct={onDownloadProductMockupPng}
      />

      {/* Linha 3: Especificações Técnicas (recolhido por defeito para menos ruído) */}
      <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowSpecsDrawer((prev) => !prev)}
          aria-expanded={showSpecsDrawer}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 dark:hover:bg-[#141417] transition-colors cursor-pointer"
        >
          <div>
            <span className="text-sm font-bold text-zinc-950 dark:text-zinc-50 block">
              Especificações da Marca (Cores HEX, Tipografia &amp; Tom)
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {currentPalette.join(' · ')}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-[#10B981] shrink-0">
            <span>{showSpecsDrawer ? 'Menos detalhes' : 'Mais detalhes'}</span>
            {showSpecsDrawer ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {showSpecsDrawer && (
          <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 1. Paleta de cores */}
              <div className="bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-50 block">
                  Paleta de cores (clique para copiar)
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {currentPalette.map((hex, i) => (
                    <div key={i} className="space-y-1 text-center">
                      <div
                        className="h-12 rounded-lg border border-black/10 cursor-pointer transition-transform hover:scale-105"
                        style={{ backgroundColor: hex }}
                        onClick={() => onCopyHex(hex)}
                        title={`Copiar ${hex}`}
                      />
                      <p className="text-[10px] font-mono font-bold text-zinc-800 dark:text-zinc-200">
                        {hex}
                      </p>
                      <p className="text-[9px] text-zinc-400 truncate">
                        {currentLabels[i]}
                      </p>
                    </div>
                  ))}
                </div>
                {copiedCode && (
                  <p className="text-[11px] text-[#047857] dark:text-[#10B981] font-bold text-center">
                    Código {copiedCode} copiado!
                  </p>
                )}
              </div>

              {/* 2. Tipografia */}
              <div className="bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-900 dark:text-zinc-50">
                    Tipografia recomendada
                  </span>
                  <span className="font-semibold text-[#047857] dark:text-[#10B981]">
                    {brand.style}
                  </span>
                </div>
                <div>
                  <div
                    className={`text-2xl font-black text-zinc-950 dark:text-zinc-50 ${
                      brand.style === 'Elegante'
                        ? 'font-serif italic'
                        : brand.style === 'Minimalista'
                        ? 'font-sans font-light tracking-widest'
                        : 'font-sans'
                    }`}
                  >
                    Aa
                  </div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                    {styleTheme.suggestedFont}
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {styleTheme.suggestedFontDesc}
                  </p>
                </div>
              </div>

              {/* 3. Personalidade */}
              <div className="bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-50 block">
                  Personalidade da marca
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  Moderna · Consciente · Clara · Acessível · Inovadora · Confiável
                </p>
                <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <Lightbulb className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0 mt-0.5" />
                  <span>
                    Consistência visual reforça confiança em todos os canais.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
