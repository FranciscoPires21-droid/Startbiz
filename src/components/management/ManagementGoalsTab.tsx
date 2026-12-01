import React from 'react';
import { Plus, Clock, Edit2, Trash2 } from 'lucide-react';
import { BusinessGoal, CompanyProfile } from '../../types';

interface ManagementGoalsTabProps {
  goals: BusinessGoal[];
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onOpenNewGoal: () => void;
  onOpenEditGoal: (goal: BusinessGoal) => void;
  onRequestDeleteGoal: (goal: BusinessGoal) => void;
}

export const ManagementGoalsTab: React.FC<ManagementGoalsTabProps> = ({
  goals,
  onUpdateProfile,
  onOpenNewGoal,
  onOpenEditGoal,
  onRequestDeleteGoal,
}) => {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div>
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50">
            Metas &amp; Objetivos Estratégicos
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Define prazos, valores-alvo e acompanha a percentagem de conclusão.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenNewGoal}
          className="px-4 py-2.5 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Objetivo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {goals.map((goal) => {
          const pct =
            goal.targetValue > 0
              ? Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100))
              : 0;

          return (
            <div
              key={goal.id}
              className={`bg-white dark:bg-[#111113] p-5 rounded-2xl border space-y-4 transition-colors ${
                goal.isCompleted
                  ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/30 dark:bg-emerald-500/10'
                  : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-zinc-500 dark:text-zinc-400">
                    {goal.category}
                  </span>
                  <h3
                    className={`font-black text-base mt-0.5 ${
                      goal.isCompleted
                        ? 'line-through text-zinc-500 dark:text-zinc-400'
                        : 'text-zinc-900 dark:text-zinc-50'
                    }`}
                  >
                    {goal.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {goal.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const updated = goals.map((g) =>
                      g.id === goal.id ? { ...g, isCompleted: !g.isCompleted } : g
                    );
                    onUpdateProfile({ goals: updated });
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                    goal.isCompleted
                      ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217]'
                      : 'bg-zinc-100 dark:bg-[#18181B] hover:bg-emerald-100 text-zinc-700 dark:text-zinc-200 hover:text-[#047857]'
                  }`}
                >
                  {goal.isCompleted ? '✓ Concluído' : 'Marcar Concluído'}
                </button>
              </div>

              <div className="space-y-1.5 bg-zinc-50 dark:bg-[#18181B] p-3 rounded-xl border border-zinc-200/70 dark:border-zinc-800">
                <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                  <span className="text-zinc-600 dark:text-zinc-300">Progresso</span>
                  <span className="text-[#047857] dark:text-[#10B981] font-black">
                    {goal.currentValue} / {goal.targetValue} {goal.unit} ({pct}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full transition-[width] duration-200 bg-[#047857] dark:bg-[#10B981]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-zinc-500 dark:text-zinc-400 font-mono text-[11px] flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Prazo: {goal.deadline}</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenEditGoal(goal)}
                    className="text-[#047857] dark:text-[#10B981] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestDeleteGoal(goal)}
                    className="text-zinc-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
