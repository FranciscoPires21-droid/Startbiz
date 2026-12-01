import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Zap,
} from 'lucide-react';
import { BusinessArea, CalendarTargetView, CompanyProfile } from '../types';
import {
  COMPANY_ARCHETYPES,
  CompanyArchetype,
  NAME_SUGGESTIONS_BY_AREA,
  PRODUCT_SUGGESTIONS_BY_AREA,
} from '../data/companyOptions';
import { AREA_TEMPLATES } from '../data/brandTemplates';
import { Button, Card } from './ui';
import { MicroWinStrip } from './MicroWinStrip';

interface IdeaStepViewProps {
  profile: CompanyProfile;
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onSelectArchetype: (arch: CompanyArchetype) => void;
  onNavigateTool?: (targetView: CalendarTargetView) => void;
}

const BUSINESS_AREAS: BusinessArea[] = [
  'Tecnologia',
  'Restaurante',
  'Loja',
  'Serviços',
  'Educação',
  'Desporto',
  'Beleza',
  'Saúde',
  'Artesanato',
  'Outro',
];

export const IdeaStepView: React.FC<IdeaStepViewProps> = ({
  profile,
  onUpdateProfile,
  onSelectArchetype,
  onNavigateTool,
}) => {
  const [name, setName] = useState(profile.name || '');
  const [businessArea, setBusinessArea] = useState<BusinessArea>(
    profile.businessArea || 'Serviços'
  );
  const [productService, setProductService] = useState(
    profile.productService || ''
  );
  const [location, setLocation] = useState(profile.location || '');
  const [microStep, setMicroStep] = useState<1 | 2 | 3>(1);
  const [showArchetypes, setShowArchetypes] = useState(false);
  const [selectedAreaFilter, setSelectedAreaFilter] = useState<string>('all');
  const [isSaved, setIsSaved] = useState(false);

  const persistValues = (
    nextName = name,
    nextArea = businessArea,
    nextProduct = productService,
    nextLocation = location
  ) => {
    onUpdateProfile({
      name: nextName,
      businessArea: nextArea,
      productService: nextProduct,
      location: nextLocation,
      checklist: {
        ...profile.checklist,
        idea: Boolean(nextName.trim()),
        product: Boolean(nextProduct.trim()),
      },
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleSave = () => {
    persistValues();
  };

  const handleAreaSelect = (area: BusinessArea) => {
    setBusinessArea(area);
    const template = AREA_TEMPLATES[area];
    const defaultProduct =
      PRODUCT_SUGGESTIONS_BY_AREA[area]?.[0] ||
      template?.sampleProducts?.[0] ||
      '';
    const nextProduct = productService.trim() ? productService : defaultProduct;
    if (!productService.trim() && defaultProduct) {
      setProductService(defaultProduct);
    }
    persistValues(name, area, nextProduct, location);
  };

  const handleQuickExample = () => {
    const suggestedNames = NAME_SUGGESTIONS_BY_AREA[businessArea] || ['StartLab'];
    const nextName = suggestedNames[0] || 'Nova Empresa';
    const nextProduct =
      PRODUCT_SUGGESTIONS_BY_AREA[businessArea]?.[0] ||
      AREA_TEMPLATES[businessArea]?.sampleProducts?.[0] ||
      'Produto ou serviço principal';
    const nextLocation = location.trim() || 'Portugal & Online';
    setName(nextName);
    setProductService(nextProduct);
    setLocation(nextLocation);
    persistValues(nextName, businessArea, nextProduct, nextLocation);
  };

  const nameSuggestions = NAME_SUGGESTIONS_BY_AREA[businessArea] || [];
  const productSuggestions = PRODUCT_SUGGESTIONS_BY_AREA[businessArea] || [];
  const filteredArchetypes =
    selectedAreaFilter === 'all'
      ? COMPANY_ARCHETYPES
      : COMPANY_ARCHETYPES.filter((a) => a.businessArea === selectedAreaFilter);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-5 overflow-x-hidden">
      <MicroWinStrip
        profile={profile}
        currentView="idea"
        onNavigate={(view) => onNavigateTool?.(view as CalendarTargetView)}
      />

      {/* Cabeçalho direto */}
      <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
              Passo Essencial
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
              Identidade da Empresa
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Define nome, setor e oferta principal em 3 micro-passos rápidos.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleQuickExample}
            leftIcon={<Zap className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
          >
            Preencher Exemplo
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleSave}
            leftIcon={isSaved ? <Check className="w-4 h-4" /> : undefined}
          >
            {isSaved ? 'Guardado' : 'Guardar Dados'}
          </Button>
        </div>
      </Card>

      {/* Navegação por 3 Micro-Passos */}
      <Card padding="md" className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          {[
            { id: 1 as const, label: '1. Nome & Ideia' },
            { id: 2 as const, label: '2. Setor' },
            { id: 3 as const, label: '3. Oferta & Local' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setMicroStep(s.id)}
              className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                microStep === s.id
                  ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217] dark:border-[#10B981]'
                  : 'bg-zinc-50 dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {microStep === 1 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 block">
                Nome da Empresa
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: NovaTech, Café Central..."
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] focus:border-[#047857] dark:focus:border-[#10B981] text-sm font-semibold text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 outline-none transition-colors"
              />
            </div>

            {nameSuggestions.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block">
                  Sugestões em 1 clique ({businessArea}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {nameSuggestions.slice(0, 5).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => {
                        setName(suggestion);
                        persistValues(suggestion, businessArea, productService, location);
                      }}
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] hover:border-[#047857] text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer transition-colors"
                    >
                      + {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  persistValues();
                  setMicroStep(2);
                }}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Guardar &amp; Escolher Setor
              </Button>
            </div>
          </div>
        )}

        {microStep === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 block">
                Setor da Empresa
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {BUSINESS_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => handleAreaSelect(area)}
                    className={`min-h-[42px] px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      businessArea === area
                        ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-[#047857] dark:border-[#10B981] font-bold'
                        : 'bg-zinc-50 dark:bg-[#18181B] hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button variant="ghost" size="sm" onClick={() => setMicroStep(1)}>
                ← Voltar
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  persistValues();
                  setMicroStep(3);
                }}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Avançar para Oferta
              </Button>
            </div>
          </div>
        )}

        {microStep === 3 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 block">
                Produto ou Serviço Principal
              </label>
              <textarea
                rows={2}
                value={productService}
                onChange={(e) => setProductService(e.target.value)}
                placeholder="O que vais vender?"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] focus:border-[#047857] dark:focus:border-[#10B981] text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 outline-none resize-none transition-colors"
              />
              {productSuggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {productSuggestions.slice(0, 3).map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => setProductService(sug)}
                      className="px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-[#047857] cursor-pointer text-left"
                    >
                      + {sug}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 block">
                Localização
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Lisboa / Online"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] focus:border-[#047857] dark:focus:border-[#10B981] text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <Button variant="ghost" size="sm" onClick={() => setMicroStep(2)}>
                ← Voltar
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={handleSave}
                  leftIcon={isSaved ? <Check className="w-4 h-4" /> : undefined}
                >
                  {isSaved ? 'Guardado!' : 'Guardar'}
                </Button>
                {onNavigateTool && (
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      persistValues();
                      onNavigateTool('brand');
                    }}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Próxima etapa: Marca
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Secção Avançada: Modelos Prontos (recolhida por defeito) */}
      <Card padding="none">
        <button
          type="button"
          onClick={() => setShowArchetypes((prev) => !prev)}
          aria-expanded={showArchetypes}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 dark:hover:bg-[#141417] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
            <div>
              <span className="text-sm font-bold text-zinc-950 dark:text-zinc-50 block">
                Modelos Prontos de Empresas ({COMPANY_ARCHETYPES.length})
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Preenche toda a empresa num clique a partir de casos reais.
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-[#10B981] shrink-0">
            <span>{showArchetypes ? 'Ocultar modelos' : 'Explorar modelos'}</span>
            {showArchetypes ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {showArchetypes && (
          <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {['all', 'Tecnologia', 'Restaurante', 'Loja', 'Serviços'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedAreaFilter(cat)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    selectedAreaFilter === cat
                      ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-[#047857]'
                      : 'bg-white dark:bg-[#18181B] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {cat === 'all' ? 'Todos' : cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredArchetypes.map((arch) => (
                <div
                  key={arch.id}
                  className="bg-zinc-50/70 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="text-2xl">{arch.emoji}</span>
                      <span>{arch.businessArea}</span>
                    </div>
                    <h3 className="font-bold text-zinc-950 dark:text-zinc-50 text-sm">
                      {arch.name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                      {arch.tagline}
                    </p>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-300 pt-1 tabular-nums">
                      €{arch.averagePrice} · {arch.expectedClients} clientes · Início €{arch.initialInvestment}
                    </div>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    onClick={() => {
                      onSelectArchetype(arch);
                      setName(arch.name);
                      setBusinessArea(arch.businessArea);
                      setProductService(arch.productService);
                      setLocation(arch.location);
                    }}
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Usar modelo
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
