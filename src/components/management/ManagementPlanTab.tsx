import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { CompanyProfile, PlanTask, TaskStatus } from '../../types';

interface ManagementPlanTabProps {
  tasks: PlanTask[];
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onOpenNewTask: () => void;
  onOpenEditTask: (task: PlanTask) => void;
  onRequestDeleteTask: (task: PlanTask) => void;
}

export const ManagementPlanTab: React.FC<ManagementPlanTabProps> = ({
  tasks,
  onUpdateProfile,
  onOpenNewTask,
  onOpenEditTask,
  onRequestDeleteTask,
}) => {
  const [selectedStage, setSelectedStage] = useState<string>('all');

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">
            Etapa:
          </span>
          <select
            value={selectedStage}
            onChange={(e) => setSelectedStage(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-bold text-zinc-900 dark:text-zinc-100 bg-white dark:bg-[#18181B]"
          >
            <option value="all">Todas as Etapas</option>
            <option value="Fase 1: Fundação">Fase 1: Fundação</option>
            <option value="Fase 2: Lançamento">Fase 2: Lançamento</option>
            <option value="Fase 3: Crescimento">Fase 3: Crescimento</option>
            <option value="Fase 4: Expansão">Fase 4: Expansão</option>
          </select>
        </div>

        <button
          type="button"
          onClick={onOpenNewTask}
          className="px-4 py-2.5 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Tarefa</span>
        </button>
      </div>

      <div className="space-y-3">
        {tasks
          .filter((t) => selectedStage === 'all' || t.stage === selectedStage)
          .map((task) => (
            <div
              key={task.id}
              className={`p-4 sm:p-5 rounded-2xl border bg-white dark:bg-[#111113] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors ${
                task.status === 'Concluída'
                  ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/20 dark:bg-emerald-500/10'
                  : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="flex items-start gap-3 flex-1">
                <input
                  type="checkbox"
                  checked={task.status === 'Concluída'}
                  onChange={() => {
                    const updated = tasks.map((t) =>
                      t.id === task.id
                        ? {
                            ...t,
                            status:
                              t.status === 'Concluída' ? 'Pendente' : ('Concluída' as TaskStatus),
                          }
                        : t
                    );
                    onUpdateProfile({ tasks: updated });
                  }}
                  className="mt-1 w-4 h-4 rounded accent-[#047857] dark:accent-[#10B981] cursor-pointer"
                />

                <div>
                  <div className="flex items-center gap-2 mb-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                    <span>{task.stage}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        task.priority === 'Urgente'
                          ? 'text-rose-600 dark:text-rose-400'
                          : task.priority === 'Alta'
                          ? 'text-amber-600 dark:text-amber-400'
                          : ''
                      }
                    >
                      {task.priority}
                    </span>
                  </div>
                  <h4
                    className={`text-sm font-bold ${
                      task.status === 'Concluída'
                        ? 'line-through text-zinc-400'
                        : 'text-zinc-900 dark:text-zinc-50'
                    }`}
                  >
                    {task.title}
                  </h4>
                  {task.description && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {task.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <select
                  value={task.status}
                  onChange={(e) => {
                    const updated = tasks.map((t) =>
                      t.id === task.id ? { ...t, status: e.target.value as TaskStatus } : t
                    );
                    onUpdateProfile({ tasks: updated });
                  }}
                  className={`text-xs font-bold px-2.5 py-1 rounded-xl border ${
                    task.status === 'Concluída'
                      ? 'bg-emerald-50 dark:bg-emerald-500/20 text-[#047857] dark:text-[#10B981] border-emerald-200 dark:border-emerald-500/40'
                      : task.status === 'Em Progresso'
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-zinc-300 dark:border-zinc-700'
                      : 'bg-zinc-50 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <option value="Pendente">Pendente</option>
                  <option value="Em Progresso">Em Progresso</option>
                  <option value="Em Revisão">Em Revisão</option>
                  <option value="Concluída">Concluída</option>
                </select>

                <span className="text-xs text-zinc-400 font-mono text-[11px] tabular-nums">
                  {task.deadline}
                </span>

                <button
                  type="button"
                  onClick={() => onOpenEditTask(task)}
                  className="p-1.5 text-zinc-400 hover:text-[#047857] dark:hover:text-[#10B981] cursor-pointer"
                  title="Editar tarefa"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onRequestDeleteTask(task)}
                  className="p-1.5 text-zinc-400 hover:text-rose-500 cursor-pointer"
                  title="Remover tarefa"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};
