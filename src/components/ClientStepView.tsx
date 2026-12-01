import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Plus,
  Trash2,
  Users,
  Zap,
} from 'lucide-react';
import {
  CalendarTargetView,
  ClientCategory,
  ClientItem,
  CompanyProfile,
} from '../types';
import {
  LOCATION_OPTIONS,
  PROBLEM_OPTIONS,
  TARGET_AUDIENCE_OPTIONS,
} from '../data/companyOptions';
import { Button, Card } from './ui';
import { MicroWinStrip } from './MicroWinStrip';

interface ClientStepViewProps {
  profile: CompanyProfile;
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onNavigateTool?: (targetView: CalendarTargetView) => void;
}

export const ClientStepView: React.FC<ClientStepViewProps> = ({
  profile,
  onUpdateProfile,
  onNavigateTool,
}) => {
  const [targetAudience, setTargetAudience] = useState(
    profile.targetAudience || ''
  );
  const [problemSolved, setProblemSolved] = useState(
    profile.problemSolved || ''
  );
  const [location, setLocation] = useState(profile.location || '');
  const [microStep, setMicroStep] = useState<1 | 2 | 3>(1);
  const [showAdvancedCrm, setShowAdvancedCrm] = useState(
    (profile.clients || []).length > 0
  );
  const [isSaved, setIsSaved] = useState(false);

  const [newClientName, setNewClientName] = useState('');
  const [newClientEmail, setNewClientEmail] = useState('');
  const [newClientCategory, setNewClientCategory] =
    useState<ClientCategory>('Novo');

  const [validations, setValidations] = useState({
    talkedToClients: profile.checklist.targetAudience || false,
    realPain: Boolean(profile.problemSolved.trim()),
    purchasingPower: profile.financials.averagePrice > 0,
    accessibleChannel: profile.marketingChannels.length > 0,
  });

  const persistValues = (
    nextAud = targetAudience,
    nextProb = problemSolved,
    nextLoc = location
  ) => {
    onUpdateProfile({
      targetAudience: nextAud,
      problemSolved: nextProb,
      location: nextLoc,
      checklist: {
        ...profile.checklist,
        targetAudience: Boolean(nextAud.trim()),
      },
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleSave = () => {
    persistValues();
  };

  const handleQuickFill = () => {
    const aud = targetAudience.trim() || TARGET_AUDIENCE_OPTIONS[0];
    const prob = problemSolved.trim() || PROBLEM_OPTIONS[0].title;
    const loc = location.trim() || LOCATION_OPTIONS[0];
    setTargetAudience(aud);
    setProblemSolved(prob);
    setLocation(loc);
    persistValues(aud, prob, loc);
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim()) return;
    const item: ClientItem = {
      id: `cli-${Date.now()}`,
      name: newClientName.trim(),
      email: newClientEmail.trim(),
      category: newClientCategory,
      totalSpent: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    onUpdateProfile({
      clients: [...(profile.clients || []), item],
    });
    setNewClientName('');
    setNewClientEmail('');
  };

  const handleRemoveClient = (id: string) => {
    onUpdateProfile({
      clients: (profile.clients || []).filter((c) => c.id !== id),
    });
  };

  const clientsList = profile.clients || [];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-5 overflow-x-hidden">
      <MicroWinStrip
        profile={profile}
        currentView="client"
        onNavigate={(view) => onNavigateTool?.(view as CalendarTargetView)}
      />

      {/* Cabeçalho */}
      <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
              Mercado &amp; Procura
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
              Clientes &amp; Público
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Define quem compra, que dor resolves e onde operas.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleQuickFill}
            leftIcon={<Zap className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
          >
            Aplicar Sugestão
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleSave}
            leftIcon={isSaved ? <Check className="w-4 h-4" /> : undefined}
          >
            {isSaved ? 'Guardado' : 'Guardar'}
          </Button>
        </div>
      </Card>

      {/* Fluxo em 3 Micro-Passos */}
      <Card padding="md" className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          {[
            { id: 1 as const, label: '1. Quem compra?' },
            { id: 2 as const, label: '2. Dor Principal' },
            { id: 3 as const, label: '3. Local & Contacto' },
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
                Cliente Ideal
              </label>
              <textarea
                rows={2}
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="Ex: Jovens adultos 25-40 anos em teletrabalho..."
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] focus:border-[#047857] dark:focus:border-[#10B981] text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 outline-none resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TARGET_AUDIENCE_OPTIONS.slice(0, 5).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setTargetAudience(opt);
                    persistValues(opt, problemSolved, location);
                  }}
                  className="text-xs px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-[#18181B] hover:border-[#047857] text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 transition-colors text-left cursor-pointer"
                >
                  + {opt}
                </button>
              ))}
            </div>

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
                Guardar &amp; Definir Dor
              </Button>
            </div>
          </div>
        )}

        {microStep === 2 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 block">
                Problema Principal que Resolves
              </label>
              <textarea
                rows={2}
                value={problemSolved}
                onChange={(e) => setProblemSolved(e.target.value)}
                placeholder="Ex: Falta de tempo para cozinhar durante a semana..."
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] focus:border-[#047857] dark:focus:border-[#10B981] text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 outline-none resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PROBLEM_OPTIONS.slice(0, 4).map((prob) => (
                <button
                  key={prob.id}
                  type="button"
                  onClick={() => {
                    setProblemSolved(prob.title);
                    persistValues(targetAudience, prob.title, location);
                  }}
                  className="text-xs px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-[#18181B] hover:border-[#047857] text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 transition-colors text-left cursor-pointer"
                >
                  + {prob.title}
                </button>
              ))}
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
                Avançar para Local
              </Button>
            </div>
          </div>
        )}

        {microStep === 3 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 block">
                Onde Operas
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Lisboa / Loja Online"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] focus:border-[#047857] dark:focus:border-[#10B981] text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LOCATION_OPTIONS.slice(0, 5).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setLocation(loc);
                    persistValues(targetAudience, problemSolved, loc);
                  }}
                  className="text-xs px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-[#18181B] hover:border-[#047857] text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 transition-colors text-left cursor-pointer"
                >
                  + {loc}
                </button>
              ))}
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
                      onNavigateTool('finances');
                    }}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Próxima etapa: Finanças
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Modo Avançado: Checklist & Lista de Contactos CRM */}
      <Card padding="none">
        <button
          type="button"
          onClick={() => setShowAdvancedCrm((prev) => !prev)}
          aria-expanded={showAdvancedCrm}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-zinc-50 dark:hover:bg-[#141417] transition-colors cursor-pointer"
        >
          <div>
            <span className="text-sm font-bold text-zinc-950 dark:text-zinc-50 block">
              Modo Avançado: Validação &amp; Contactos ({clientsList.length})
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Checklist de validação rápida e registo direto de clientes.
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-[#10B981] shrink-0">
            <span>{showAdvancedCrm ? 'Menos detalhes' : 'Mais detalhes'}</span>
            {showAdvancedCrm ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {showAdvancedCrm && (
          <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {[
                { id: 'talkedToClients', label: 'Conversei com clientes' },
                { id: 'realPain', label: 'Problema urgente' },
                { id: 'purchasingPower', label: 'Capacidade de compra' },
                { id: 'accessibleChannel', label: 'Canal de contacto definido' },
              ].map((item) => {
                const checked =
                  validations[item.id as keyof typeof validations];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setValidations((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id as keyof typeof validations],
                      }))
                    }
                    className={`min-h-[44px] p-3 rounded-xl border transition-colors cursor-pointer flex items-center gap-2.5 text-left ${
                      checked
                        ? 'bg-emerald-50/70 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/40 text-emerald-950 dark:text-zinc-50'
                        : 'bg-zinc-50 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-zinc-300 dark:text-zinc-600 shrink-0" />
                    )}
                    <span className="text-xs font-semibold">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                Registar Contacto / Cliente ({clientsList.length})
              </h2>

              <form
                onSubmit={handleAddClient}
                className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 bg-zinc-50 dark:bg-[#18181B] p-3 rounded-xl border border-zinc-200 dark:border-zinc-800"
              >
                <input
                  type="text"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  placeholder="Nome..."
                  className="min-h-[40px] px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-zinc-50 bg-white dark:bg-[#111113] outline-none"
                />
                <input
                  type="email"
                  value={newClientEmail}
                  onChange={(e) => setNewClientEmail(e.target.value)}
                  placeholder="Email..."
                  className="min-h-[40px] px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-50 bg-white dark:bg-[#111113] outline-none"
                />
                <select
                  value={newClientCategory}
                  onChange={(e) =>
                    setNewClientCategory(e.target.value as ClientCategory)
                  }
                  className="min-h-[40px] px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-zinc-50 bg-white dark:bg-[#111113] outline-none"
                >
                  <option value="Novo">Novo</option>
                  <option value="Lead">Lead</option>
                  <option value="Recorrente">Recorrente</option>
                  <option value="VIP">VIP</option>
                  <option value="B2B">B2B</option>
                </select>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  leftIcon={<Plus className="w-3.5 h-3.5" />}
                >
                  Adicionar
                </Button>
              </form>

              {clientsList.length === 0 ? (
                <p className="text-xs text-zinc-400 text-center py-3">
                  Sem clientes registados ainda.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {clientsList.map((c) => (
                    <div
                      key={c.id}
                      className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#18181B] flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                          {c.name}
                        </p>
                        {c.email && (
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                            {c.email}
                          </p>
                        )}
                        <span className="text-[11px] font-medium text-[#047857] dark:text-[#10B981] mt-1 inline-block">
                          {c.category}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveClient(c.id)}
                        className="p-1 text-zinc-400 hover:text-rose-500 cursor-pointer"
                        title="Remover cliente"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
