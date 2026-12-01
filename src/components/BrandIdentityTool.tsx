import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Layout,
  Plus,
  Share2,
  Trash2,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import {
  BrandIdentity,
  BrandStyle,
  BusinessArea,
  CalendarTargetView,
  ColorPresetId,
  CompanyProfile,
} from '../types';
import {
  AREA_TEMPLATES,
  COLOR_PRESETS,
  STYLE_CONFIGS,
} from '../data/brandTemplates';
import {
  MAIN_COLOR_PRESETS,
  QUICK_ICONS,
  STYLE_OPTIONS,
} from '../data/brandCatalog';
import { AdSuggestion, get5AdImageSuggestions } from '../data/adSuggestions';
import {
  exportAllBrandKitPng,
  exportBrandLogoPng,
  exportBusinessCardPng,
  exportProductMockupPng,
  exportSocialPostPng,
} from '../utils/pngExporter';
import { WebsiteBuilder } from './WebsiteBuilder';
import { SocialPostStudio } from './SocialPostStudio';
import { MicroWinStrip } from './MicroWinStrip';
import { getBrandStyleTheme } from './brand/brandStyleTheme';
import { BrandLogoPreviewPanel } from './brand/BrandLogoPreviewPanel';
import { BrandBriefingsPanel } from './brand/BrandBriefingsPanel';
import { BrandStationeryTab } from './brand/BrandStationeryTab';
import { BrandIconModal } from './brand/BrandIconModal';

interface BrandIdentityToolProps {
  profile: CompanyProfile;
  onUpdateBrand: (brand: Partial<BrandIdentity>) => void;
  onUpdateSlogan: (slogan: string) => void;
  onUpdateName?: (name: string) => void;
  onNavigateTool?: (targetView: CalendarTargetView) => void;
}

export const BrandIdentityTool: React.FC<BrandIdentityToolProps> = ({
  profile,
  onUpdateBrand,
  onUpdateSlogan,
  onUpdateName,
  onNavigateTool,
}) => {
  const { brand, name } = profile;
  const [activeTab, setActiveTab] = useState<
    'brand-identity' | 'website' | 'ads' | 'stationery'
  >('brand-identity');
  const [focusedStep, setFocusedStep] = useState<1 | 2 | 3>(1);
  const [showAdvancedControls, setShowAdvancedControls] = useState(
    Boolean(brand.uploadedLogoUrl)
  );
  const [isIconModalOpen, setIsIconModalOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copiedAdId, setCopiedAdId] = useState<number | null>(null);
  const [downloadSuccessToast, setDownloadSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState(
    'Kit de identidade descarregado!'
  );
  const [toastType, setToastType] = useState<'ok' | 'err'>('ok');
  const [showHexInput, setShowHexInput] = useState(false);
  const [hexInputValue, setHexInputValue] = useState('#10B981');

  const logoUploadRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string, type: 'ok' | 'err' = 'ok') => {
    setToastMessage(msg);
    setToastType(type);
    setDownloadSuccessToast(true);
    setTimeout(() => setDownloadSuccessToast(false), 3500);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      showToast('A imagem é demasiado grande (máx: 8MB).', 'err');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onUpdateBrand({ uploadedLogoUrl: dataUrl });
        showToast('Logótipo carregado com sucesso!', 'ok');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveUploadedLogo = () => {
    onUpdateBrand({ uploadedLogoUrl: undefined });
    if (logoUploadRef.current) logoUploadRef.current.value = '';
    showToast('Logótipo removido. A usar ícone vetorial.', 'ok');
  };

  const activeColor = COLOR_PRESETS[brand.colors] || COLOR_PRESETS['natureza'];
  const activeStyle = STYLE_CONFIGS[brand.style] || STYLE_CONFIGS['Moderno'];
  const currentPalette = brand.customPalette || activeColor.paletteColors;
  const currentLabels = activeColor.colorLabels || [
    'Cor 1',
    'Cor 2',
    'Cor 3',
    'Cor 4',
  ];

  const brandName = name || 'A Tua Marca';
  const brandSlogan = brand.slogan || '';
  const brandIcon = brand.logoIcon || 'Sparkles';
  const styleTheme = getBrandStyleTheme(brand.style, currentPalette);

  const handleApplySectorPreset = () => {
    const area: BusinessArea = profile.businessArea || 'Serviços';
    const template = AREA_TEMPLATES[area] || AREA_TEMPLATES.Serviços;
    const sectorDefaults: Record<BusinessArea, { colors: ColorPresetId; style: BrandStyle }> = {
      Tecnologia: { colors: 'moderna', style: 'Minimalista' },
      Restaurante: { colors: 'quente', style: 'Elegante' },
      Loja: { colors: 'natureza', style: 'Moderno' },
      Serviços: { colors: 'elegante', style: 'Profissional' },
      Educação: { colors: 'azul-branco', style: 'Moderno' },
      Desporto: { colors: 'laranja-preto', style: 'Jovem' },
      Beleza: { colors: 'pastel', style: 'Elegante' },
      Saúde: { colors: 'verde-branco', style: 'Minimalista' },
      Artesanato: { colors: 'vibrante', style: 'Divertido' },
      Outro: { colors: 'verde-branco', style: 'Moderno' },
    };
    const visualPreset = sectorDefaults[area] || sectorDefaults.Outro;
    onUpdateBrand({
      colors: visualPreset.colors,
      style: visualPreset.style,
      logoIcon: template.suggestedIcon,
      customPalette: undefined,
    });
    if (!brandSlogan.trim() && template.defaultSlogan) {
      onUpdateSlogan(template.defaultSlogan);
    }
    showToast(`Preset de ${area} aplicado em 1 clique!`, 'ok');
  };

  const handleDownloadLogoPng = async () => {
    const res = await exportBrandLogoPng({
      brandName,
      brandSlogan,
      iconName: brandIcon,
      colors: currentPalette,
      style: brand.style,
      uploadedLogoUrl: brand.uploadedLogoUrl,
    });
    if (res.ok) showToast('Logo oficial PNG descarregado!', 'ok');
    else showToast(res.error || 'Erro ao exportar logótipo PNG.', 'err');
  };

  const handleDownloadSocialPostPng = async () => {
    const res = await exportSocialPostPng({
      brandName,
      brandSlogan,
      iconName: brandIcon,
      colors: currentPalette,
      style: brand.style,
      uploadedLogoUrl: brand.uploadedLogoUrl,
    });
    if (res.ok) showToast('Post Instagram 1080×1080 PNG descarregado!', 'ok');
    else showToast(res.error || 'Erro ao exportar post PNG.', 'err');
  };

  const handleDownloadBusinessCardPng = async () => {
    const slug =
      brandName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'empresa';
    const res = await exportBusinessCardPng({
      brandName,
      brandSlogan,
      iconName: brandIcon,
      colors: currentPalette,
      style: brand.style,
      location: profile.location,
      phone: profile.contactPhone || '+351 912 345 678',
      email: profile.contactEmail || `geral@${slug}.pt`,
      website: `www.${slug}.pt`,
      uploadedLogoUrl: brand.uploadedLogoUrl,
    });
    if (res.ok) showToast('Cartão de visita duplo PNG descarregado!', 'ok');
    else showToast(res.error || 'Erro ao exportar cartão PNG.', 'err');
  };

  const handleDownloadProductMockupPng = async () => {
    const res = await exportProductMockupPng({
      brandName,
      brandSlogan,
      iconName: brandIcon,
      colors: currentPalette,
      style: brand.style,
      uploadedLogoUrl: brand.uploadedLogoUrl,
    });
    if (res.ok) showToast('Mockup de produto PNG descarregado!', 'ok');
    else showToast(res.error || 'Erro ao exportar mockup PNG.', 'err');
  };

  const handleDownloadAllPng = async () => {
    const res = await exportAllBrandKitPng({
      brandName,
      brandSlogan,
      iconName: brandIcon,
      colors: currentPalette,
      style: brand.style,
      location: profile.location,
      phone: profile.contactPhone,
      email: profile.contactEmail,
      uploadedLogoUrl: brand.uploadedLogoUrl,
    });
    setIsDownloadModalOpen(false);
    if (res.ok) showToast('Todo o kit de identidade PNG descarregado!', 'ok');
    else showToast(res.error || 'Erro ao exportar kit PNG.', 'err');
  };

  const adSuggestions = get5AdImageSuggestions(profile);

  const handleCopyHex = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCopyAdPrompt = (ad: AdSuggestion) => {
    const fullBriefing =
      `[BRIEFING FOTOGRÁFICO - ${brandName}]\n` +
      `Título: ${ad.title}\nFormato: ${ad.format} (${ad.dimensions})\n` +
      `Cenário: ${ad.imageComposition.scene}\nLuz: ${ad.imageComposition.lighting}\n` +
      `Headline: ${ad.copywriting.headline}\nCTA: ${ad.copywriting.ctaButton}\n`;
    navigator.clipboard?.writeText(fullBriefing);
    setCopiedAdId(ad.id);
    setTimeout(() => setCopiedAdId(null), 2500);
  };

  const handleDownloadBrandKit = () => {
    const kitText =
      `KIT DE IDENTIDADE VISUAL - STARTBIZ\n\n` +
      `Marca: ${brandName}\nSlogan: ${brandSlogan}\nEstilo: ${brand.style}\nÍcone: ${brandIcon}\n` +
      `Cores: ${currentPalette.join(' · ')}\nFonte: ${activeStyle.badge} (${activeStyle.voiceTone})\n`;
    const blob = new Blob([kitText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${brandName.toLowerCase().replace(/\s+/g, '_')}_manual_identidade.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Manual de identidade (.txt) descarregado!', 'ok');
  };

  const handleCustomColorChange = (index: number, newColor: string) => {
    const updated: [string, string, string, string] = [
      currentPalette[0],
      currentPalette[1],
      currentPalette[2],
      currentPalette[3],
    ];
    updated[index] = newColor;
    onUpdateBrand({ customPalette: updated });
  };

  return (
    <div className="w-full min-h-screen bg-zinc-50 dark:bg-[#09090B] overflow-x-hidden">
      {/* Cabeçalho Unificado */}
      <div className="bg-white dark:bg-[#111113] border-b border-zinc-200 dark:border-zinc-800 md:sticky md:top-15 z-20 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
              Estúdio Visual
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 dark:text-white">
              Identidade da Marca
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Logo, paleta, mockups e website numa interface direta.
            </p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto max-w-full">
            <div className="flex items-center bg-zinc-100 dark:bg-[#18181B] p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setActiveTab('brand-identity')}
                className={`min-h-[44px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'brand-identity'
                    ? 'bg-white dark:bg-[#111113] text-[#047857] dark:text-[#10B981] font-bold shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                Identidade &amp; Mockups
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('website')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'website'
                    ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] font-bold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Layout className="w-3.5 h-3.5 shrink-0" />
                <span>Criar Website</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ads')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'ads'
                    ? 'bg-white dark:bg-[#111113] text-[#047857] dark:text-[#10B981] font-bold shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>Posts &amp; Anúncios</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('stationery')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'stationery'
                    ? 'bg-white dark:bg-[#111113] text-[#047857] dark:text-[#10B981] font-bold shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                Faturas &amp; Loja
              </button>
            </div>
          </div>
        </div>
      </div>

      {downloadSuccessToast && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4">
          <div
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 ${
              toastType === 'err'
                ? 'bg-rose-50 dark:bg-rose-500/20 border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
                : 'bg-emerald-50 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
            }`}
          >
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => setDownloadSuccessToast(false)}
              className="p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-5">
        <MicroWinStrip
          profile={profile}
          currentView="brand"
          onNavigate={(view) => onNavigateTool?.(view as CalendarTargetView)}
        />

        {activeTab === 'brand-identity' && (
          <div className="flex flex-col lg:flex-row items-start gap-6">
            {/* COLUNA ESQUERDA: Controlos guiados em 3 micro-passos */}
            <div className="w-full lg:w-[360px] xl:w-[380px] shrink-0 space-y-4">
              {/* Barra de 1-Clique Preset + Navegação Micro-Passos */}
              <div className="bg-white dark:bg-[#111113] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-zinc-900 dark:text-zinc-50">
                    Configuração Rápida
                  </span>
                  <button
                    type="button"
                    onClick={handleApplySectorPreset}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] text-xs font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 shrink-0" />
                    <span>Aplicar preset</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 1 as const, label: '1. Nome' },
                    { id: 2 as const, label: '2. Estilo' },
                    { id: 3 as const, label: '3. Símbolo' },
                  ].map((step) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setFocusedStep(step.id)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        focusedStep === step.id
                          ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                          : 'bg-zinc-50 dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Micro-passo 1: Nome & Slogan */}
              <div
                className={`bg-white dark:bg-[#111113] p-4 rounded-2xl border space-y-3 transition-colors ${
                  focusedStep === 1
                    ? 'border-[#047857] dark:border-[#10B981]'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div>
                  <label
                    htmlFor="brand-name-input"
                    className="block text-xs font-bold text-zinc-800 dark:text-zinc-100 mb-1"
                  >
                    1. Nome da Marca
                  </label>
                  <input
                    id="brand-name-input"
                    type="text"
                    value={name || ''}
                    onChange={(e) => onUpdateName && onUpdateName(e.target.value)}
                    placeholder="Ex: NovaMarca, Atelier Verde..."
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-sm font-medium text-zinc-900 dark:text-zinc-50 focus:outline-none focus:border-[#047857] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brand-slogan-input"
                    className="block text-xs font-bold text-zinc-800 dark:text-zinc-100 mb-1"
                  >
                    Slogan (opcional)
                  </label>
                  <input
                    id="brand-slogan-input"
                    type="text"
                    value={brandSlogan}
                    onChange={(e) => onUpdateSlogan(e.target.value)}
                    placeholder="Ex: Escolhas simples para o teu dia"
                    className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-sm font-medium text-zinc-900 dark:text-zinc-50 focus:outline-none focus:border-[#047857] transition-colors"
                  />
                </div>
              </div>

              {/* Micro-passo 2: Estilo Visual & Paleta */}
              <div
                className={`bg-white dark:bg-[#111113] p-4 rounded-2xl border space-y-4 transition-colors ${
                  focusedStep === 2
                    ? 'border-[#047857] dark:border-[#10B981]'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-100">
                      2. Estilo visual
                    </h3>
                    <span className="text-[11px] font-semibold text-[#047857] dark:text-[#10B981]">
                      {brand.style}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {STYLE_OPTIONS.map(({ style, icon: IconComponent }) => {
                      const isSelected = brand.style === style;
                      return (
                        <button
                          key={style}
                          type="button"
                          id={`btn-style-${style.toLowerCase()}`}
                          onClick={() => onUpdateBrand({ style })}
                          className={`p-2.5 rounded-xl border text-center transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                            isSelected
                              ? 'border-2 border-[#047857] dark:border-[#10B981] bg-emerald-50/70 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] font-bold'
                              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <IconComponent className="w-3.5 h-3.5 shrink-0" />
                          <span className="text-xs">{style}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-100">
                    Paleta de cores
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {MAIN_COLOR_PRESETS.map((presetId) => {
                      const preset = COLOR_PRESETS[presetId];
                      const isSelected = brand.colors === presetId;
                      const dots = preset.paletteColors.slice(0, 3);
                      return (
                        <button
                          key={presetId}
                          type="button"
                          id={`btn-preset-${presetId}`}
                          onClick={() =>
                            onUpdateBrand({
                              colors: presetId,
                              customPalette: undefined,
                            })
                          }
                          className={`p-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'border-2 border-[#047857] dark:border-[#10B981] bg-emerald-50/30 dark:bg-emerald-500/10'
                              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] hover:border-zinc-300'
                          }`}
                        >
                          <div className="flex items-center -space-x-1">
                            {dots.map((hex, i) => (
                              <span
                                key={i}
                                className="w-3.5 h-3.5 rounded-full border border-white"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 ml-1.5 truncate">
                            {preset.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Micro-passo 3: Ícone & Modo Avançado */}
              <div
                className={`bg-white dark:bg-[#111113] p-4 rounded-2xl border space-y-3 transition-colors ${
                  focusedStep === 3
                    ? 'border-[#047857] dark:border-[#10B981]'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-100">
                    3. Símbolo da marca
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsIconModalOpen(true)}
                    className="text-xs font-semibold text-[#047857] dark:text-[#10B981] hover:underline cursor-pointer"
                  >
                    Ver catálogo →
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {QUICK_ICONS.map(({ name: iconName, icon: IconComponent }) => {
                    const isSelected =
                      brandIcon === iconName && !brand.uploadedLogoUrl;
                    return (
                      <button
                        key={iconName}
                        type="button"
                        id={`btn-icon-${iconName.toLowerCase()}`}
                        onClick={() => onUpdateBrand({ logoIcon: iconName })}
                        className={`aspect-square rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-2 border-[#047857] dark:border-[#10B981] bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981]'
                            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                        }`}
                        title={iconName}
                      >
                        <IconComponent className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>

                {/* Toggle Modo Avançado (Hex + Upload Logótipo) */}
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setShowAdvancedControls((prev) => !prev)}
                    aria-expanded={showAdvancedControls}
                    className="w-full flex items-center justify-between text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer py-1"
                  >
                    <span>Modo Avançado: HEX &amp; Upload</span>
                    {showAdvancedControls ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {showAdvancedControls && (
                    <div className="pt-3 space-y-3">
                      <div className="flex items-center gap-2">
                        {currentPalette.map((hex, i) => (
                          <div key={i} className="relative">
                            <label
                              htmlFor={`color-picker-${i}`}
                              className="w-7 h-7 rounded-full border border-zinc-300 cursor-pointer block"
                              style={{ backgroundColor: hex }}
                              title={`Editar ${currentLabels[i]}: ${hex}`}
                            />
                            <input
                              id={`color-picker-${i}`}
                              type="color"
                              value={hex.startsWith('#') ? hex : '#047857'}
                              onChange={(e) =>
                                handleCustomColorChange(i, e.target.value)
                              }
                              className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                            />
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setHexInputValue(currentPalette[0] || '#10B981');
                            setShowHexInput((prev) => !prev);
                          }}
                          className="w-7 h-7 rounded-full border border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-500 cursor-pointer"
                          title="Código HEX manual"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {showHexInput && (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={hexInputValue}
                            onChange={(e) => setHexInputValue(e.target.value)}
                            placeholder="#10B981"
                            maxLength={7}
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-50 text-xs font-mono uppercase"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const trimmed = hexInputValue.trim();
                              if (/^#[0-9A-Fa-f]{6}$/.test(trimmed)) {
                                handleCustomColorChange(0, trimmed.toUpperCase());
                                setShowHexInput(false);
                                showToast(`Cor atualizada para ${trimmed.toUpperCase()}`, 'ok');
                              } else {
                                showToast('Código HEX inválido (ex: #10B981).', 'err');
                              }
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#047857] text-white text-xs font-bold cursor-pointer"
                          >
                            Aplicar
                          </button>
                        </div>
                      )}

                      <input
                        ref={logoUploadRef}
                        type="file"
                        accept="image/png, image/jpeg, image/jpg, image/svg+xml, image/webp"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />

                      {brand.uploadedLogoUrl ? (
                        <div className="p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-500/10 flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 truncate">
                            Logótipo carregado
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => logoUploadRef.current?.click()}
                              className="px-2 py-1 bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-700 text-xs font-semibold rounded-lg cursor-pointer"
                            >
                              Trocar
                            </button>
                            <button
                              type="button"
                              onClick={handleRemoveUploadedLogo}
                              className="p-1 text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-500/15 rounded-lg cursor-pointer"
                              title="Remover"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => logoUploadRef.current?.click()}
                          className="w-full py-2 px-3 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-[#047857] text-zinc-700 dark:text-zinc-200 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Carregar Logótipo (PNG/SVG)</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* COLUNA DIREITA: Pré-visualização + Mockups */}
            <BrandLogoPreviewPanel
              profile={profile}
              brandName={brandName}
              brandSlogan={brandSlogan}
              brandIcon={brandIcon}
              currentPalette={currentPalette}
              currentLabels={currentLabels}
              styleTheme={styleTheme}
              isDownloadModalOpen={isDownloadModalOpen}
              setIsDownloadModalOpen={setIsDownloadModalOpen}
              copiedCode={copiedCode}
              onCopyHex={handleCopyHex}
              onUpdateFavorites={(nextFavs, added) => {
                onUpdateBrand({ favoriteMockupIds: nextFavs });
                showToast(
                  added
                    ? 'Mockup guardado nos favoritos!'
                    : 'Mockup removido dos favoritos.',
                  'ok'
                );
              }}
              onNotify={showToast}
              onDownloadLogoPng={handleDownloadLogoPng}
              onDownloadSocialPostPng={handleDownloadSocialPostPng}
              onDownloadBusinessCardPng={handleDownloadBusinessCardPng}
              onDownloadProductMockupPng={handleDownloadProductMockupPng}
              onDownloadAllPng={handleDownloadAllPng}
              onDownloadBrandKitTxt={handleDownloadBrandKit}
            />
          </div>
        )}

        {activeTab === 'website' && <WebsiteBuilder profile={profile} />}

        {activeTab === 'ads' && (
          <div className="space-y-8">
            <SocialPostStudio profile={profile} />
            <BrandBriefingsPanel
              brandName={brandName}
              adSuggestions={adSuggestions}
              copiedAdId={copiedAdId}
              onCopyAdPrompt={handleCopyAdPrompt}
            />
          </div>
        )}

        {activeTab === 'stationery' && (
          <BrandStationeryTab
            profile={profile}
            brandName={brandName}
            brandSlogan={brandSlogan}
            brandIcon={brandIcon}
            currentPalette={currentPalette}
          />
        )}
      </div>

      <BrandIconModal
        isOpen={isIconModalOpen}
        brandIcon={brandIcon}
        onSelectIcon={(iconName) => onUpdateBrand({ logoIcon: iconName })}
        onClose={() => setIsIconModalOpen(false)}
      />
    </div>
  );
};
