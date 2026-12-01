import React from 'react';
import {
  Plus,
  UserCheck,
  Edit2,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { CompanyProfile, TeamMember } from '../../types';

interface ManagementTeamTabProps {
  profile: CompanyProfile;
  team: TeamMember[];
  totalPayroll: number;
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onOpenNewMember: () => void;
  onOpenEditMember: (member: TeamMember) => void;
  onRequestDeleteMember: (member: TeamMember) => void;
}

export const ManagementTeamTab: React.FC<ManagementTeamTabProps> = ({
  profile,
  team,
  totalPayroll,
  onUpdateProfile,
  onOpenNewMember,
  onOpenEditMember,
  onRequestDeleteMember,
}) => {
  const handleAddSampleMember = () => {
    const sampleMember: TeamMember = {
      id: `tm-${Date.now()}`,
      name: team.length === 0 ? 'Ana Ferreira (Exemplo)' : `Colaborador #${team.length + 1}`,
      role: 'Operações & Atendimento',
      department: profile.businessArea || 'Operações',
      email: `equipa@${(profile.name || 'empresa').toLowerCase().replace(/[^a-z0-9]/g, '') || 'startbiz'}.pt`,
      monthlySalary: 950,
      contractType: 'Part-time',
      startDate: new Date().toISOString().split('T')[0],
    };
    onUpdateProfile({ team: [sampleMember, ...team] });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div>
          <h2 className="text-base font-extrabold text-zinc-900 dark:text-zinc-50">
            Membros da Equipa &amp; Colaboradores
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            Folha Salarial Total:{' '}
            <strong className="text-zinc-900 dark:text-zinc-100">
              €{totalPayroll.toLocaleString('pt-PT')}/mês
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAddSampleMember}
            className="min-h-[40px] px-3.5 py-2 bg-zinc-100 dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors duration-150"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
            <span>Adicionar Exemplo</span>
          </button>

          <button
            type="button"
            onClick={onOpenNewMember}
            className="min-h-[40px] px-4 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors duration-150"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar Funcionário</span>
          </button>
        </div>
      </div>

      {team.length === 0 ? (
        <div className="bg-white dark:bg-[#111113] p-10 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 text-center space-y-3">
          <UserCheck className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto" />
          <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            Sem colaboradores registados
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Adiciona membros à equipa para acompanhar salários e integrar nos custos fixos.
          </p>
          <button
            type="button"
            onClick={handleAddSampleMember}
            className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#032217] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Adicionar Membro Exemplo</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((m) => (
            <div
              key={m.id}
              className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] font-black text-sm flex items-center justify-center shrink-0">
                    {m.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-zinc-900 dark:text-zinc-50">
                      {m.name}
                    </h3>
                    <span className="text-xs font-bold text-[#047857] dark:text-[#10B981] block">
                      {m.role}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] bg-zinc-100 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-200 font-bold px-2 py-0.5 rounded-md">
                  {m.contractType}
                </span>
              </div>

              <div className="space-y-1 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-[#18181B] p-3 rounded-xl border border-zinc-200/70 dark:border-zinc-800">
                <div className="flex items-center justify-between gap-2">
                  <span>Email:</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-100 truncate">
                    {m.email || '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>Departamento:</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                    {m.department}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 tabular-nums">
                  <span>Salário Mensal:</span>
                  <span className="font-black text-[#047857] dark:text-[#10B981] text-sm">
                    €{m.monthlySalary.toLocaleString('pt-PT')}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenEditMember(m)}
                  className="text-[#047857] dark:text-[#10B981] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Editar Cargo / Salário</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRequestDeleteMember(m)}
                  className="text-zinc-400 hover:text-rose-500 cursor-pointer p-1"
                  title="Remover funcionário"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
