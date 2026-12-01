import React, { useState } from 'react';
import { Plus, Target, Edit2, Trash2 } from 'lucide-react';
import { ClientItem, CompanyProfile } from '../../types';

interface ManagementClientsTabProps {
  profile: CompanyProfile;
  clients: ClientItem[];
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onOpenNewClient: () => void;
  onOpenEditClient: (client: ClientItem) => void;
  onRequestDeleteClient: (client: ClientItem) => void;
}

export const ManagementClientsTab: React.FC<ManagementClientsTabProps> = ({
  profile,
  clients,
  onUpdateProfile,
  onOpenNewClient,
  onOpenEditClient,
  onRequestDeleteClient,
}) => {
  const [clientCategoryFilter, setClientCategoryFilter] = useState<string>('all');
  const [audienceDescription, setAudienceDescription] = useState(profile.targetAudience || '');
  const [isEditingAudience, setIsEditingAudience] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Categoria:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'VIP', 'Recorrente', 'B2B', 'Lead', 'Novo'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setClientCategoryFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors duration-150 cursor-pointer ${
                  clientCategoryFilter === cat
                    ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217]'
                    : 'bg-zinc-100 dark:bg-[#18181B] hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
                }`}
              >
                {cat === 'all' ? 'Todos' : cat}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenNewClient}
          className="px-4 py-2.5 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-colors duration-150"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Cliente</span>
        </button>
      </div>

      <div className="bg-zinc-50 dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
            <h3 className="text-sm font-black uppercase text-zinc-900 dark:text-zinc-50">
              Público-Alvo Definido
            </h3>
          </div>
          {isEditingAudience ? (
            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                value={audienceDescription}
                onChange={(e) => setAudienceDescription(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-700 rounded-xl"
              />
              <button
                type="button"
                onClick={() => {
                  onUpdateProfile({ targetAudience: audienceDescription });
                  setIsEditingAudience(false);
                }}
                className="px-3 py-1.5 bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                Guardar
              </button>
            </div>
          ) : (
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
              {profile.targetAudience || 'Ainda não especificaste o público-alvo prioritário.'}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsEditingAudience(!isEditingAudience)}
          className="px-3 py-1.5 bg-white dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 text-xs font-bold rounded-xl shrink-0 cursor-pointer"
        >
          {isEditingAudience ? 'Fechar' : 'Definir Público-Alvo'}
        </button>
      </div>

      <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-[#18181B] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="py-3.5 px-4">Nome do Cliente</th>
                <th className="py-3.5 px-4">Contacto</th>
                <th className="py-3.5 px-4">Categoria</th>
                <th className="py-3.5 px-4">Total Gasto</th>
                <th className="py-3.5 px-4">Notas</th>
                <th className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {clients
                .filter((c) => clientCategoryFilter === 'all' || c.category === clientCategoryFilter)
                .map((client) => (
                  <tr
                    key={client.id}
                    className="hover:bg-zinc-50/80 dark:hover:bg-[#18181B]/70 transition-colors"
                  >
                    <td className="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                      {client.name}
                    </td>
                    <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300">
                      <div>{client.email}</div>
                      {client.phone && (
                        <div className="text-[10px] text-zinc-400">{client.phone}</div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          client.category === 'VIP'
                            ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                            : client.category === 'Recorrente'
                            ? 'bg-emerald-100 dark:bg-emerald-500/20 text-[#047857] dark:text-[#10B981]'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200'
                        }`}
                      >
                        {client.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-extrabold text-zinc-900 dark:text-zinc-100 tabular-nums">
                      €{(client.totalSpent || 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-zinc-500 dark:text-zinc-400 max-w-xs truncate">
                      {client.notes || '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenEditClient(client)}
                          className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-500 dark:text-zinc-300 hover:text-[#047857] dark:hover:text-[#10B981] cursor-pointer"
                          title="Editar cliente"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestDeleteClient(client)}
                          className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg text-zinc-400 hover:text-rose-600 cursor-pointer"
                          title="Remover cliente"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
