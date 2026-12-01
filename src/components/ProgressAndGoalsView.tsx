import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  Target,
  Award,
  Plus,
  Check,
  Trash2,
  Edit3,
  Clock,
  ArrowRight,
  Lock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  BusinessGoal,
  CalendarTargetView,
  CompanyProfile,
  DeviceMode,
  GoalHorizon,
  ThemeMode,
} from '../types';
import {
  ACHIEVEMENT_DEFINITIONS,
  computeCompanyProgress,
} from '../utils/progressEngine';
import { DynamicIcon } from './DynamicIcon';
import { ConfirmDialog } from './ConfirmDialog';
import { Badge, Button, Card, EmptyState, Input, Modal, Select } from './ui';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';

interface ProgressAndGoalsViewProps {
  profile: CompanyProfile;
  deviceMode: DeviceMode;
  theme: ThemeMode;
  onUpdateGoals: (goals: BusinessGoal[], logMessage: string) => void;
  onOpenTool: (targetView: CalendarTargetView) => void;
}

const HORIZON_LABELS: { id: 'all' | GoalHorizon; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'diario', label: 'Diários' },
  { id: 'semanal', label: 'Semanais' },
  { id: 'mensal', label: 'Mensais' },
];

export const ProgressAndGoalsView: React.FC<ProgressAndGoalsViewProps> = ({
  profile,
  deviceMode,
  theme,
  onUpdateGoals,
  onOpenTool,
}) => {
  const isMobile = useIsMobileViewport(deviceMode);
  const isDark = theme === 'dark';

  const report = useMemo(() => computeCompanyProgress(profile), [profile]);
  const goals = profile.goals || [];
  const unlockedMap = profile.unlockedAchievements || {};

  // Secções minimizadas por defeito — utilizador expande o que lhe interessa
  const [showDepartmentsDetail, setShowDepartmentsDetail] = useState(false);
  const [showChartDetail, setShowChartDetail] = useState(false);
  const [showGoalsSection, setShowGoalsSection] = useState(true);
  const [expandedGoalIds, setExpandedGoalIds] = useState<Record<string, boolean>>({});
  const [showAchievementsSection, setShowAchievementsSection] = useState(false);
  const [expandedAchievementIds, setExpandedAchievementIds] = useState<Record<string, boolean>>({});

  const [horizonFilter, setHorizonFilter] = useState<'all' | GoalHorizon>('all');
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<BusinessGoal | null>(null);
  const [goalToDelete, setGoalToDelete] = useState<BusinessGoal | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formTarget, setFormTarget] = useState<number>(10);
  const [formCurrent, setFormCurrent] = useState<number>(0);
  const [formUnit, setFormUnit] = useState('vendas');
  const [formCategory, setFormCategory] = useState<BusinessGoal['category']>('Vendas');
  const [formHorizon, setFormHorizon] = useState<GoalHorizon>('semanal');
  const [formDeadline, setFormDeadline] = useState(
    new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
  );
  const [formError, setFormError] = useState('');

  const openCreateGoal = () => {
    setEditingGoal(null);
    setFormTitle('');
    setFormDesc('');
    setFormTarget(10);
    setFormCurrent(0);
    setFormUnit('vendas');
    setFormCategory('Vendas');
    setFormHorizon(horizonFilter === 'all' ? 'semanal' : horizonFilter);
    setFormDeadline(new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
    setFormError('');
    setGoalModalOpen(true);
  };

  const openEditGoal = (g: BusinessGoal) => {
    setEditingGoal(g);
    setFormTitle(g.title);
    setFormDesc(g.description || '');
    setFormTarget(g.targetValue);
    setFormCurrent(g.currentValue);
    setFormUnit(g.unit);
    setFormCategory(g.category);
    setFormHorizon(g.horizon || 'semanal');
    setFormDeadline(g.deadline);
    setFormError('');
    setGoalModalOpen(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      setFormError('Indica um título para o objetivo.');
      return;
    }
    if (formTarget <= 0) {
      setFormError('A meta deve ser superior a zero.');
      return;
    }

    const isDone = formCurrent >= formTarget;
    if (editingGoal) {
      const updated = goals.map((g) =>
        g.id === editingGoal.id
          ? {
              ...g,
              title: formTitle.trim(),
              description: formDesc.trim(),
              targetValue: formTarget,
              currentValue: formCurrent,
              unit: formUnit.trim() || 'un.',
              category: formCategory,
              horizon: formHorizon,
              deadline: formDeadline,
              isCompleted: isDone || g.isCompleted,
            }
          : g
      );
      onUpdateGoals(updated, `Objetivo atualizado: ${formTitle.trim()}`);
    } else {
      const newGoal: BusinessGoal = {
        id: `goal-${Date.now()}`,
        title: formTitle.trim(),
        description: formDesc.trim(),
        targetValue: formTarget,
        currentValue: formCurrent,
        unit: formUnit.trim() || 'un.',
        deadline: formDeadline,
        category: formCategory,
        horizon: formHorizon,
        isCompleted: isDone,
      };
      onUpdateGoals([...goals, newGoal], `Novo objetivo criado: ${newGoal.title}`);
    }
    setShowGoalsSection(true);
    setGoalModalOpen(false);
  };

  const handleIncrementGoal = (g: BusinessGoal) => {
    const nextVal = Math.min(g.targetValue, g.currentValue + 1);
    const completed = nextVal >= g.targetValue;
    const updated = goals.map((item) =>
      item.id === g.id ? { ...item, currentValue: nextVal, isCompleted: completed } : item
    );
    onUpdateGoals(updated, `Progresso registado em "${g.title}" (${nextVal}/${g.targetValue})`);
  };

  const handleToggleGoalComplete = (g: BusinessGoal) => {
    const nextDone = !g.isCompleted;
    const updated = goals.map((item) =>
      item.id === g.id
        ? {
            ...item,
            isCompleted: nextDone,
            currentValue: nextDone ? item.targetValue : item.currentValue,
          }
        : item
    );
    onUpdateGoals(
      updated,
      nextDone ? `Objetivo concluído: ${g.title}` : `Objetivo reaberto: ${g.title}`
    );
  };

  const filteredGoals = goals.filter(
    (g) => horizonFilter === 'all' || (g.horizon || 'semanal') === horizonFilter
  );

  const unlockedCount = Object.keys(unlockedMap).filter((k) =>
    Boolean(unlockedMap[k as keyof typeof unlockedMap])
  ).length;

  const completedGoalsCount = goals.filter((g) => g.isCompleted).length;
  const completedDeptsCount = report.departments.filter((d) => d.percent >= 100).length;

  const chartData = report.departments.map((d) => ({
    name: d.name.split(' ')[0],
    fullName: d.name,
    percent: d.percent,
  }));

  return (
    <div
      className={`w-full mx-auto px-4 py-6 space-y-4 overflow-x-hidden ${
        isMobile ? 'max-w-md pb-24' : 'max-w-5xl sm:px-6 lg:px-8 py-7 space-y-5'
      }`}
    >
      {/* 1. RESUMO COMPACTO DO PROGRESSO GLOBAL */}
      <Card padding="md" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
                Visão Geral da Empresa
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
                Progresso &amp; Objetivos
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {report.businessStatus} · {completedDeptsCount}/{report.departments.length} departamentos concluídos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right tabular-nums">
              <span className="text-3xl sm:text-4xl font-black text-[#047857] dark:text-[#10B981]">
                {report.overallProgress}%
              </span>
            </div>
            <Button
              variant="primary"
              size="sm"
              data-testid="btn-create-goal"
              onClick={openCreateGoal}
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              Novo Objetivo
            </Button>
          </div>
        </div>

        {/* Barra de progresso global limpa */}
        <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#047857] dark:bg-[#10B981] transition-all"
            style={{ width: `${report.overallProgress}%` }}
          />
        </div>

        {/* Barra de controlo para aprofundar departamentos / gráfico */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-zinc-100 dark:border-zinc-800">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Clica na seta para consultar os 8 departamentos ou o gráfico comparativo.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDepartmentsDetail((prev) => !prev)}
              aria-expanded={showDepartmentsDetail}
              className="min-h-[44px] sm:min-h-[34px] px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] hover:border-emerald-500/60 text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>{showDepartmentsDetail ? 'Ocultar departamentos' : 'Ver 8 departamentos'}</span>
              {showDepartmentsDetail ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {showDepartmentsDetail && (
          <div className="pt-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {report.departments.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => onOpenTool(dept.targetView)}
                  className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181B] hover:border-emerald-500/60 text-left space-y-1.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                      {dept.name}
                    </span>
                    <span className="text-xs font-bold text-[#047857] dark:text-[#10B981] tabular-nums shrink-0">
                      {dept.percent}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#047857] dark:bg-[#10B981] transition-all"
                      style={{ width: `${dept.percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span className="truncate">{dept.nextAction}</span>
                    <ArrowRight className="w-3 h-3 shrink-0 ml-1" />
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowChartDetail((prev) => !prev)}
                className="text-xs font-semibold text-[#047857] dark:text-[#10B981] inline-flex items-center gap-1 cursor-pointer hover:underline"
              >
                <span>{showChartDetail ? 'Ocultar gráfico' : 'Ver gráfico comparativo'}</span>
                {showChartDetail ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {showChartDetail && (
              <div className="h-56 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -16, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke={isDark ? '#27272A' : '#E4E4E7'}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: isDark ? '#A1A1AA' : '#52525B', fontSize: 11 }}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fill: isDark ? '#A1A1AA' : '#52525B', fontSize: 11 }}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      formatter={(v) => [`${Number(v) || 0}%`, 'Conclusão']}
                      labelFormatter={(_, payload) =>
                        payload?.[0]?.payload?.fullName || ''
                      }
                      contentStyle={{
                        borderRadius: '10px',
                        backgroundColor: isDark ? '#111113' : '#FFFFFF',
                        borderColor: isDark ? '#27272A' : '#E4E4E7',
                        color: isDark ? '#FAFAFA' : '#09090B',
                      }}
                    />
                    <Bar dataKey="percent" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell
                          key={idx}
                          fill={
                            entry.percent >= 75
                              ? '#047857'
                              : entry.percent >= 40
                              ? '#10B981'
                              : '#34D399'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* 2. OBJETIVOS DA EMPRESA (COLAPSÁVEL + LINHAS MINIMIZADAS) */}
      <Card padding="none">
        <button
          type="button"
          onClick={() => setShowGoalsSection((prev) => !prev)}
          aria-expanded={showGoalsSection}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-zinc-50/80 dark:hover:bg-[#141417] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Target className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50">
                Objetivos da Empresa
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                {completedGoalsCount}/{goals.length} concluídos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            <span>{showGoalsSection ? 'Minimizar' : 'Ver objetivos'}</span>
            {showGoalsSection ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {showGoalsSection && (
          <div className="px-5 pb-5 pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {HORIZON_LABELS.map((h) => {
                  const active = horizonFilter === h.id;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setHorizonFilter(h.id)}
                      className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors border ${
                        active
                          ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-transparent'
                          : 'bg-zinc-50 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {h.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredGoals.length === 0 ? (
              <EmptyState
                icon={<Target className="w-5 h-5" />}
                title="Nenhum objetivo neste filtro"
                description="Cria uma meta clara para esta semana ou mês."
                action={
                  <Button variant="secondary" size="sm" onClick={openCreateGoal}>
                    + Novo Objetivo
                  </Button>
                }
              />
            ) : (
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                {filteredGoals.map((goal) => {
                  const pct =
                    goal.targetValue > 0
                      ? Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100))
                      : 0;
                  const isOpen = Boolean(expandedGoalIds[goal.id]);

                  return (
                    <div
                      key={goal.id}
                      className={`transition-colors ${
                        goal.isCompleted
                          ? 'bg-emerald-50/30 dark:bg-emerald-500/5'
                          : 'bg-white dark:bg-[#111113]'
                      }`}
                    >
                      {/* Linha mínima por defeito */}
                      <div className="px-4 py-3 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedGoalIds((prev) => ({ ...prev, [goal.id]: !isOpen }))
                          }
                          aria-expanded={isOpen}
                          className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer"
                        >
                          <span className="text-xs font-bold tabular-nums text-[#047857] dark:text-[#10B981] w-10 shrink-0">
                            {pct}%
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-xs sm:text-sm font-semibold truncate ${
                                goal.isCompleted
                                  ? 'line-through text-zinc-500'
                                  : 'text-zinc-950 dark:text-zinc-50'
                              }`}
                            >
                              {goal.title}
                            </p>
                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                              {goal.currentValue}/{goal.targetValue} {goal.unit} · {goal.category}
                            </p>
                          </div>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleGoalComplete(goal)}
                            className={`min-h-[44px] sm:min-h-[32px] px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer border transition-colors ${
                              goal.isCompleted
                                ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                                : 'bg-zinc-50 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200'
                            }`}
                          >
                            {goal.isCompleted ? '✓ Feito' : 'Concluir'}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedGoalIds((prev) => ({ ...prev, [goal.id]: !isOpen }))
                            }
                            aria-label={isOpen ? 'Minimizar detalhes' : 'Ver mais detalhes'}
                            className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 flex items-center justify-center p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Detalhes aprofundados quando o utilizador clica na seta */}
                      {isOpen && (
                        <div className="px-4 pb-3.5 pt-2 border-t border-zinc-100 dark:border-zinc-800/70 space-y-3 bg-zinc-50/60 dark:bg-[#141417]">
                          {goal.description && (
                            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                              {goal.description}
                            </p>
                          )}

                          <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#047857] dark:bg-[#10B981] transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="text-zinc-500 dark:text-zinc-400 tabular-nums flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Prazo: {goal.deadline}</span>
                              <span>·</span>
                              <span>{goal.horizon || 'semanal'}</span>
                            </span>

                            <div className="flex items-center gap-2">
                              {!goal.isCompleted && (
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  onClick={() => handleIncrementGoal(goal)}
                                >
                                  +1 {goal.unit}
                                </Button>
                              )}
                              <button
                                type="button"
                                onClick={() => openEditGoal(goal)}
                                className="p-1.5 text-zinc-400 hover:text-[#047857] dark:hover:text-[#10B981] cursor-pointer"
                                aria-label="Editar objetivo"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setGoalToDelete(goal)}
                                className="p-1.5 text-zinc-400 hover:text-rose-600 cursor-pointer"
                                aria-label="Apagar objetivo"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* 3. CONQUISTAS DA EMPRESA (MINIMIZADAS POR DEFEITO) */}
      <Card padding="none">
        <button
          type="button"
          onClick={() => setShowAchievementsSection((prev) => !prev)}
          aria-expanded={showAchievementsSection}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-zinc-50/80 dark:hover:bg-[#141417] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Award className="w-4 h-4 text-amber-500 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50">
                Conquistas da Empresa
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                {unlockedCount} de {ACHIEVEMENT_DEFINITIONS.length} desbloqueadas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            <span>{showAchievementsSection ? 'Minimizar' : 'Saiba mais'}</span>
            {showAchievementsSection ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {showAchievementsSection && (
          <div className="px-5 pb-5 pt-3 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ACHIEVEMENT_DEFINITIONS.map((ach) => {
              const unlockedAt = unlockedMap[ach.id];
              const unlocked = Boolean(unlockedAt);
              const isOpen = Boolean(expandedAchievementIds[ach.id]);

              return (
                <div
                  key={ach.id}
                  className={`rounded-xl border transition-colors ${
                    unlocked
                      ? 'bg-emerald-50/40 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/35'
                      : 'bg-zinc-50/60 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 opacity-85'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedAchievementIds((prev) => ({
                        ...prev,
                        [ach.id]: !isOpen,
                      }))
                    }
                    aria-expanded={isOpen}
                    className="w-full p-3 flex items-center justify-between gap-2.5 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          unlocked
                            ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217]'
                            : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'
                        }`}
                      >
                        <DynamicIcon name={ach.iconName} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                          {ach.title}
                        </p>
                        <p className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold tabular-nums">
                          +{ach.coinReward} BizCoins · {ach.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {unlocked ? (
                        <CheckCircle2 className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-zinc-400" />
                      )}
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-zinc-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-zinc-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-3 pb-3 pt-2 border-t border-zinc-200/60 dark:border-zinc-800 space-y-1">
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {ach.description}
                      </p>
                      {unlockedAt && (
                        <span className="text-[11px] font-semibold text-[#047857] dark:text-[#10B981] tabular-nums block">
                          Desbloqueada em {new Date(unlockedAt).toLocaleDateString('pt-PT')}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Modal Criar / Editar Objetivo */}
      <Modal
        isOpen={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        title={editingGoal ? 'Editar Objetivo' : 'Criar Novo Objetivo'}
        size="md"
        footer={
          <div className="flex items-center justify-end gap-2 w-full">
            <Button variant="secondary" size="sm" onClick={() => setGoalModalOpen(false)}>
              Cancelar
            </Button>
            <Button
              type="submit"
              form="goal-modal-form"
              variant="primary"
              size="sm"
              leftIcon={<Check className="w-3.5 h-3.5" />}
            >
              Guardar Objetivo
            </Button>
          </div>
        }
      >
        <form id="goal-modal-form" onSubmit={handleSaveGoal} className="space-y-3.5">
          {formError && (
            <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 text-xs font-semibold text-rose-700 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block mb-1">
              Título *
            </label>
            <Input
              type="text"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="Ex: Fechar 10 vendas esta semana"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block mb-1">
                Horizonte
              </label>
              <Select
                value={formHorizon}
                onChange={(e) => setFormHorizon(e.target.value as GoalHorizon)}
              >
                <option value="diario">Diário</option>
                <option value="semanal">Semanal</option>
                <option value="mensal">Mensal</option>
              </Select>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block mb-1">
                Categoria
              </label>
              <Select
                value={formCategory}
                onChange={(e) =>
                  setFormCategory(e.target.value as BusinessGoal['category'])
                }
              >
                <option value="Vendas">Vendas</option>
                <option value="Marketing">Marketing</option>
                <option value="Produto">Produto</option>
                <option value="Equipa">Equipa</option>
                <option value="Geral">Geral</option>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div>
              <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block mb-1">
                Meta
              </label>
              <Input
                type="number"
                min="1"
                value={formTarget}
                onChange={(e) => setFormTarget(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block mb-1">
                Atual
              </label>
              <Input
                type="number"
                min="0"
                value={formCurrent}
                onChange={(e) => setFormCurrent(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block mb-1">
                Unidade
              </label>
              <Input
                type="text"
                value={formUnit}
                onChange={(e) => setFormUnit(e.target.value)}
                placeholder="vendas / €"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block mb-1">
              Prazo
            </label>
            <Input
              type="date"
              value={formDeadline}
              onChange={(e) => setFormDeadline(e.target.value)}
            />
          </div>
        </form>
      </Modal>

      {/* Confirmação antes de apagar objetivo */}
      <ConfirmDialog
        isOpen={Boolean(goalToDelete)}
        title="Eliminar objetivo?"
        message={
          goalToDelete
            ? `Tens a certeza que queres remover o objetivo "${goalToDelete.title}"?`
            : ''
        }
        confirmLabel="Eliminar"
        onCancel={() => setGoalToDelete(null)}
        onConfirm={() => {
          if (goalToDelete) {
            onUpdateGoals(
              goals.filter((g) => g.id !== goalToDelete.id),
              `Objetivo removido: ${goalToDelete.title}`
            );
          }
          setGoalToDelete(null);
        }}
      />
    </div>
  );
};
