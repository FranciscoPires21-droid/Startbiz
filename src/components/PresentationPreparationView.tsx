import React, { useState, useEffect } from 'react';
import {
  Presentation,
  Download,
  RefreshCw,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Sliders,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  Edit3,
  Lightbulb,
  ArrowRight,
  Play,
  RotateCcw,
  Layers,
  Send,
  Check,
} from 'lucide-react';
import { CompanyProfile } from '../types';
import { COLOR_PRESETS } from '../data/brandTemplates';
import { exportPitchDeckToPptx, PresentationSlide } from '../utils/pptxExporter';
import {
  generatePresentationDeck,
  PresentationTone,
} from '../utils/presentationGenerator';

interface PresentationPreparationViewProps {
  profile: CompanyProfile;
}

export const PresentationPreparationView: React.FC<PresentationPreparationViewProps> = ({
  profile,
}) => {
  const [tone, setTone] = useState<PresentationTone>('investor');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [generationCount, setGenerationCount] = useState<number>(0);
  const [slides, setSlides] = useState<PresentationSlide[]>(() =>
    generatePresentationDeck(profile, { tone: 'investor', generationIndex: 0 })
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);

  // Paleta de cores da empresa
  const brandPreset = COLOR_PRESETS[profile.brand.colors] || COLOR_PRESETS.moderna;
  const primaryColor = brandPreset.primary || '#4F46E5';
  const secondaryColor = brandPreset.secondary || '#6366F1';
  const bgLightColor = brandPreset.bgLight || '#F8FAFC';

  // Atualiza os slides quando o perfil muda (se for o estado inicial)
  useEffect(() => {
    setSlides(
      generatePresentationDeck(profile, {
        tone,
        customPrompt,
        generationIndex: generationCount,
      })
    );
  }, [profile.name, profile.brand.slogan, profile.businessArea]);

  // Função para refazer a apresentação
  const handleRegenerate = (newTone?: PresentationTone, newPrompt?: string) => {
    setIsRegenerating(true);
    const selectedTone = newTone || tone;
    const promptToUse = newPrompt !== undefined ? newPrompt : customPrompt;

    setTimeout(() => {
      const nextCount = generationCount + 1;
      setGenerationCount(nextCount);
      if (newTone) setTone(newTone);

      const updatedSlides = generatePresentationDeck(profile, {
        tone: selectedTone,
        customPrompt: promptToUse,
        generationIndex: nextCount,
      });

      setSlides(updatedSlides);
      setIsRegenerating(false);
      setFeedbackMessage(
        promptToUse
          ? `Apresentação refeita com as tuas orientações: "${promptToUse}"`
          : `Apresentação refeita com sucesso no estilo ${
              selectedTone === 'investor'
                ? 'Investidores & Finanças'
                : selectedTone === 'commercial'
                ? 'Comercial & Clientes'
                : selectedTone === 'startup'
                ? 'Startup & Inovação'
                : 'Simples & Direto'
            }!`
      );

      setTimeout(() => setFeedbackMessage(null), 5000);
    }, 450);
  };

  // Função para descarregar o ficheiro .pptx
  const handleDownloadPptx = async () => {
    setIsExporting(true);
    setExportSuccess(false);
    setExportError(null);
    try {
      await exportPitchDeckToPptx(profile, slides, {
        primary: brandPreset.primary,
        secondary: brandPreset.secondary,
        accent: brandPreset.accent,
        bgLight: brandPreset.bgLight,
      });
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 4000);
    } catch (error) {
      console.error('Erro ao exportar apresentação .pptx:', error);
      setExportError('Houve um problema ao gerar o PowerPoint. Por favor tenta novamente.');
    } finally {
      setIsExporting(false);
    }
  };

  const currentSlide = slides[activeSlideIndex] || slides[0];

  // Dicas de apresentação para o orador
  const speakerTips: Record<number, { time: string; advice: string }> = {
    1: {
      time: '30 seg',
      advice:
        'Apresenta-te com firmeza e entusiasmo. Diz o nome da tua empresa e a frase de impacto com clareza.',
    },
    2: {
      time: '60 seg',
      advice:
        'Faz o interlocutor sentir a dor do cliente. Mostra que o problema é real, custoso e urgente.',
    },
    3: {
      time: '60 seg',
      advice:
        'Apresenta a tua solução como o alívio imediato para essa dor. Destaca o que vos torna únicos.',
    },
    4: {
      time: '45 seg',
      advice:
        'Define claramente quem é o cliente ideal. Mostra que conheces exatamente os seus hábitos e necessidades.',
    },
    5: {
      time: '45 seg',
      advice:
        'Explica a personalidade da marca e por que motivo os clientes confiam em ti em vez dos concorrentes.',
    },
    6: {
      time: '75 seg',
      advice:
        'O slide mais importante para investidores e bancos: sê transparente nos preços, margens e ponto de equilíbrio.',
    },
    7: {
      time: '60 seg',
      advice:
        'Mostra como vais atrair clientes sem desperdiçar dinheiro. Foca nos canais de maior conversão.',
    },
    8: {
      time: '45 seg',
      advice:
        'Termina com energia! Apresenta os próximos 3 passos imediatos e convida para uma conversa direta.',
    },
  };

  const currentTip = speakerTips[currentSlide.slideNumber] || {
    time: '45 seg',
    advice: 'Mantém contacto visual e fala com convicção e clareza.',
  };

  const handleUpdateSlideContent = (index: number, newPoint: string, pointIdx: number) => {
    setSlides((prev) => {
      const copy = [...prev];
      const targetSlide = { ...copy[index] };
      const updatedPoints = [...targetSlide.contentPoints];
      updatedPoints[pointIdx] = newPoint;
      targetSlide.contentPoints = updatedPoints;
      copy[index] = targetSlide;
      return copy;
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 animate-in fade-in duration-300 overflow-x-hidden">
      {/* 1. CABEÇALHO HERO & AÇÕES PRINCIPAIS */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-8 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-bold tracking-wide">
              <Presentation className="w-4 h-4" />
              <span>APRESENTAÇÃO · PITCH DECK (.PPTX)</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Apresentação (.pptx)
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Pitch Deck de 8 slides para <span className="text-indigo-300 font-bold">{profile.name || 'a tua empresa'}</span>. Descarrega em PowerPoint.
            </p>
          </div>

          {/* Botões de Ação de Alto Destaque */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {/* Botão de Download .PPTX */}
            <button
              onClick={handleDownloadPptx}
              disabled={isExporting}
              className={`px-6 py-3.5 rounded-2xl font-black text-sm text-white shadow-lg transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer ${
                exportSuccess
                  ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/30'
                  : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 hover:scale-103 active:scale-95 shadow-indigo-500/30'
              }`}
            >
              {isExporting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>A preparar ficheiro .pptx...</span>
                </>
              ) : exportSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Apresentação Descarregada!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>Descarregar .pptx (PowerPoint)</span>
                </>
              )}
            </button>

            {/* Botão Rápido Refazer */}
            <button
              onClick={() => handleRegenerate()}
              disabled={isRegenerating}
              className="px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 hover:scale-103 active:scale-95 text-white font-bold text-xs sm:text-sm border border-white/10 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              title="Refazer a apresentação com nova composição de conteúdo"
            >
              <RefreshCw className={`w-4 h-4 text-indigo-300 ${isRegenerating ? 'animate-spin' : ''}`} />
              <span>{isRegenerating ? 'A refazer...' : 'Refazer Apresentação'}</span>
            </button>
          </div>
        </div>

        {/* Feedback dinâmico após refazer */}
        {feedbackMessage && (
          <div className="mt-4 p-3 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-200 text-xs flex items-center gap-2 animate-in fade-in">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span>{feedbackMessage}</span>
          </div>
        )}
        {exportError && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />
            <span>{exportError}</span>
          </div>
        )}
      </div>

      {/* 2. CAIXA INTERATIVA: "DIZ PARA EU REFAZER" (PROMPT & ESTILOS) */}
      <div className="bg-white dark:bg-[#0D1B3A] rounded-3xl border border-slate-200 dark:border-[#1E3461] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-[#1E3461] pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              Personalizar ou Dizer para Refazer
            </h2>
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-300">
            Versão atual: <span className="font-bold text-slate-700 dark:text-white">v{generationCount + 1}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Seletor de Estilo / Tom */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
              Foco da Apresentação:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'investor', label: 'Investidores', icon: '💼' },
                { id: 'commercial', label: 'Clientes & Vendas', icon: '🎯' },
                { id: 'startup', label: 'Startup & Tech', icon: '🚀' },
                { id: 'simple', label: 'Simples & Direto', icon: '✨' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleRegenerate(item.id as PresentationTone)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all text-left flex items-center gap-2 cursor-pointer ${
                    tone === item.id
                      ? 'bg-indigo-50 dark:bg-sky-500/20 border-indigo-300 dark:border-sky-400 text-indigo-700 dark:text-cyan-300 shadow-2xs'
                      : 'bg-slate-50/70 dark:bg-[#102247] border-slate-200 dark:border-[#1E3461] text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#162d5c]'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Campo para instruções personalizadas do utilizador */}
          <div className="lg:col-span-2 space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
              Diz o que queres que a apresentação mude ou enfatize:
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleRegenerate(undefined, customPrompt);
                  }
                }}
                placeholder="Ex: Foca mais nos custos reduzidos, dá ênfase às redes sociais, tom mais jovem..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#1E3461] bg-slate-50/50 dark:bg-[#102247] text-xs sm:text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-indigo-500 transition-all"
              />
              <button
                onClick={() => handleRegenerate(undefined, customPrompt)}
                disabled={isRegenerating}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Refazer com estas Instruções</span>
              </button>
            </div>

            {/* Sugestões rápidas de pedidos de alteração */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-slate-400 dark:text-slate-300 font-medium">Sugestões:</span>
              {[
                'Mais foco em retorno financeiro',
                'Destacar proximidade local',
                'Enfatizar experiência do cliente',
                'Simplificar termos técnicos',
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCustomPrompt(suggestion);
                    handleRegenerate(undefined, suggestion);
                  }}
                  className="text-[10px] bg-slate-100 dark:bg-[#102247] hover:bg-indigo-50 dark:hover:bg-[#162d5c] hover:text-indigo-600 dark:hover:text-cyan-300 text-slate-600 dark:text-slate-200 px-2 py-0.5 rounded-full border border-slate-200 dark:border-[#1E3461] transition-colors cursor-pointer"
                >
                  + {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. VISUALIZADOR DE SLIDES INTERATIVO */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              Pré-visualização da Apresentação ({slides.length} Diapositivos)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Navega pelos diapositivos abaixo ou clica num slide para pré-visualizar.
            </p>
          </div>

          {/* Navegação Prev / Next */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-200 bg-slate-100 dark:bg-[#0D1B3A] border border-slate-200 dark:border-[#1E3461] px-3 py-1 rounded-lg tabular-nums">
              Slide {activeSlideIndex + 1} de {slides.length}
            </span>
            <button
              onClick={() => setActiveSlideIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeSlideIndex === 0}
              className="p-2 rounded-xl border border-slate-200 dark:border-[#1E3461] bg-white dark:bg-[#0D1B3A] hover:bg-slate-50 dark:hover:bg-[#102247] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-slate-700 dark:text-white" />
            </button>
            <button
              onClick={() => setActiveSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))}
              disabled={activeSlideIndex === slides.length - 1}
              className="p-2 rounded-xl border border-slate-200 dark:border-[#1E3461] bg-white dark:bg-[#0D1B3A] hover:bg-slate-50 dark:hover:bg-[#102247] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-slate-700 dark:text-white" />
            </button>
          </div>
        </div>

        {/* Miniaturas de Todos os Slides */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlideIndex;
            return (
              <button
                key={slide.id}
                onClick={() => setActiveSlideIndex(idx)}
                className={`p-2.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-20 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 dark:bg-sky-500 text-white border-indigo-600 dark:border-sky-400 shadow-md ring-2 ring-indigo-300/60'
                    : 'bg-white dark:bg-[#0D1B3A] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1E3461] hover:border-indigo-300 dark:hover:border-sky-400'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-[#102247] text-slate-500 dark:text-slate-300'
                    }`}
                  >
                    0{slide.slideNumber}
                  </span>
                  {idx === 0 && <span className="text-[9px] font-bold">CAPA</span>}
                </div>
                <p
                  className={`text-[11px] font-bold leading-tight line-clamp-2 ${
                    isActive ? 'text-white' : 'text-slate-800 dark:text-white'
                  }`}
                >
                  {slide.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* ÁREA PRINCIPAL DO SLIDE (FORMATO 16:9 PROPORCIONAL) */}
        <div className="bg-slate-900 rounded-3xl p-3 sm:p-6 shadow-2xl border border-slate-800">
          <div
            className={`w-full aspect-video rounded-2xl relative overflow-hidden transition-all duration-300 flex flex-col justify-between ${
              currentSlide.layoutType === 'cover'
                ? 'bg-slate-950 text-white p-6 sm:p-12'
                : 'bg-white text-slate-900 p-6 sm:p-10 border border-slate-100'
            }`}
          >
            {/* Barra superior de acento com cor da marca */}
            <div
              className="absolute top-0 left-0 right-0 h-2"
              style={{ backgroundColor: primaryColor }}
            />

            {/* SE FOR SLIDE DE CAPA */}
            {currentSlide.layoutType === 'cover' ? (
              <div className="flex-1 flex flex-col justify-between relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: primaryColor }}
                    />
                    <span className="text-[11px] font-mono tracking-widest uppercase text-slate-400">
                      STARTBIZ • PITCH DECK OFICIAL
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">
                    {profile.businessArea || 'Empresa'}
                  </span>
                </div>

                <div className="space-y-3 my-auto">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
                    {currentSlide.title}
                  </h1>
                  <p className="text-lg sm:text-2xl text-slate-300 font-medium max-w-3xl">
                    {currentSlide.subtitle}
                  </p>
                </div>

                <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-300">
                    {currentSlide.contentPoints.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-indigo-400 font-bold">•</span>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* SLIDES DE CONTEÚDO (LAYOUT PREMIUM) */
              <div className="flex-1 flex flex-col justify-between">
                {/* Cabeçalho do Slide */}
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className="font-mono font-black text-[10px] uppercase tracking-wider"
                      style={{ color: primaryColor }}
                    >
                      {currentSlide.category} • SLIDE {currentSlide.slideNumber} DE {slides.length}
                    </span>
                    <span className="font-extrabold text-slate-400">
                      {profile.name || 'StartBiz'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {currentSlide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    {currentSlide.subtitle}
                  </p>
                </div>

                {/* Corpo do Slide: Grid com Pontos & Métricas/Callout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 my-auto py-3">
                  {/* Coluna de Pontos Principais */}
                  <div
                    className={`${
                      currentSlide.metrics || currentSlide.callout
                        ? 'lg:col-span-7'
                        : 'lg:col-span-12'
                    } space-y-3 bg-slate-50/90 p-4 sm:p-5 rounded-2xl border border-slate-200/80`}
                  >
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                      Tópicos Centrais:
                    </span>
                    <div className="space-y-2.5">
                      {currentSlide.contentPoints.map((point, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          <span
                            className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                            style={{ backgroundColor: primaryColor }}
                          />
                          <p className="text-slate-800 leading-relaxed font-medium">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Coluna Direita: Métricas ou Callout */}
                  {(currentSlide.metrics || currentSlide.callout) && (
                    <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                      {currentSlide.metrics ? (
                        currentSlide.metrics.map((metric, mIdx) => (
                          <div
                            key={mIdx}
                            className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between"
                          >
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              {metric.label}
                            </span>
                            <span
                              className="text-xl sm:text-2xl font-black"
                              style={{ color: primaryColor }}
                            >
                              {metric.value}
                            </span>
                            {metric.note && (
                              <span className="text-[10px] text-slate-500 mt-0.5">
                                {metric.note}
                              </span>
                            )}
                          </div>
                        ))
                      ) : currentSlide.callout ? (
                        <div className="h-full p-5 rounded-2xl bg-indigo-50/80 border border-indigo-100 flex flex-col justify-center space-y-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                            {currentSlide.callout.label}
                          </span>
                          <p className="text-xs sm:text-sm font-semibold text-indigo-950 leading-relaxed">
                            {currentSlide.callout.text}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>

                {/* Rodapé do Slide */}
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100">
                  <span>
                    {profile.name} • Apresentação de Negócio • Slide {currentSlide.slideNumber}
                  </span>
                  <span>StartBiz — Da ideia ao negócio</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. GUIA & DICAS PARA O ORADOR NESTE SLIDE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Dica do Orador */}
        <div className="md:col-span-2 bg-white dark:bg-[#0D1B3A] rounded-3xl border border-slate-200 dark:border-[#1E3461] p-6 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                O Que Dizer no Slide {currentSlide.slideNumber}: {currentSlide.title}
              </h3>
            </div>
            <span className="text-xs font-mono font-bold bg-amber-50 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-500/30">
              Tempo recomendado: {currentTip.time}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {currentTip.advice}
          </p>

          <div className="pt-2 border-t border-slate-100 dark:border-[#1E3461] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-300">
            <span>Dica: Mantém uma postura confiante e evita ler o ecrã linha por linha.</span>
            <button
              onClick={() => setActiveSlideIndex((prev) => (prev + 1) % slides.length)}
              className="font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Próximo Slide ({activeSlideIndex === slides.length - 1 ? 1 : activeSlideIndex + 2})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Resumo de Exportação e Formato */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase text-indigo-300 block">
              Ficheiro Oficial
            </span>
            <h4 className="font-black text-white text-base">
              Microsoft PowerPoint (.pptx)
            </h4>
            <p className="text-xs text-slate-400">
              Compatível com PowerPoint, Google Slides, Apple Keynote e Canva.
            </p>
          </div>

          <button
            onClick={handleDownloadPptx}
            disabled={isExporting}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-300" />
            <span>{isExporting ? 'A exportar...' : 'Descarregar (.pptx)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
