import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { CompanyProfile, FinancialTransaction } from '../../types';

interface ManagementFinanceTabProps {
  profile: CompanyProfile;
  transactions: FinancialTransaction[];
  totalReceitas: number;
  totalDespesas: number;
  saldoAtual: number;
  lucroLiquido: number;
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onOpenNewTx: (type: 'receita' | 'despesa') => void;
  onOpenEditTx: (tx: FinancialTransaction) => void;
  onRequestDeleteTx: (tx: FinancialTransaction) => void;
}

export const ManagementFinanceTab: React.FC<ManagementFinanceTabProps> = ({
  profile,
  transactions,
  totalReceitas,
  totalDespesas,
  saldoAtual,
  lucroLiquido,
  onUpdateProfile,
  onOpenNewTx,
  onOpenEditTx,
  onRequestDeleteTx,
}) => {
  const [budgetVal, setBudgetVal] = useState(profile.budget?.monthlyBudget || 2500);
  const [isEditingBudget, setIsEditingBudget] = useState(false);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">
            Lucro Líquido Real
          </span>
          <div className="text-2xl font-black text-[#047857] dark:text-[#10B981] tabular-nums">
            €{lucroLiquido.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
            Receitas (€{totalReceitas.toLocaleString()}) - Despesas (€{totalDespesas.toLocaleString()})
          </p>
        </div>

        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">
            Saldo Atual em Caixa
          </span>
          <div
            className={`text-2xl font-black tabular-nums ${
              saldoAtual >= 0 ? 'text-zinc-900 dark:text-zinc-50' : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            €{saldoAtual.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Disponibilidade líquida para tesouraria e operações
          </p>
        </div>

        <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">
              Orçamento Mensal
            </span>
            <button
              type="button"
              onClick={() => setIsEditingBudget(!isEditingBudget)}
              className="text-[10px] text-[#047857] dark:text-[#10B981] font-bold hover:underline cursor-pointer"
            >
              {isEditingBudget ? 'Fechar' : 'Alterar'}
            </button>
          </div>

          {isEditingBudget ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={budgetVal}
                onChange={(e) => setBudgetVal(Number(e.target.value))}
                className="w-full px-2 py-1 text-xs border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 rounded-lg font-bold tabular-nums"
              />
              <button
                type="button"
                onClick={() => {
                  onUpdateProfile({
                    budget: {
                      monthlyBudget: budgetVal,
                      marketingBudget: profile.budget?.marketingBudget || 500,
                    },
                  });
                  setIsEditingBudget(false);
                }}
                className="px-2 py-1 bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] text-xs font-bold rounded-lg cursor-pointer"
              >
                OK
              </button>
            </div>
          ) : (
            <div className="text-2xl font-black text-zinc-900 dark:text-zinc-50 tabular-nums">
              €{budgetVal.toLocaleString('pt-PT')}
            </div>
          )}

          <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full ${
                totalDespesas > budgetVal ? 'bg-rose-500' : 'bg-[#047857] dark:bg-[#10B981]'
              }`}
              style={{ width: `${Math.min(100, budgetVal > 0 ? (totalDespesas / budgetVal) * 100 : 0)}%` }}
            />
          </div>
          <span className="text-[10px] text-zinc-400 tabular-nums">
            Gasto: €{totalDespesas.toLocaleString()} de €{budgetVal.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-black text-base text-zinc-900 dark:text-zinc-50">
              Fluxo de Caixa (Receitas &amp; Despesas)
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Adicionar, editar e remover movimentos com valores precisos.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenNewTx('receita')}
              className="px-3.5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Receita</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenNewTx('despesa')}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Despesa</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-[#18181B] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-800">
              <tr>
                <th className="py-3 px-4">Tipo</th>
                <th className="py-3 px-4">Descrição</th>
                <th className="py-3 px-4">Categoria</th>
                <th className="py-3 px-4">Data</th>
                <th className="py-3 px-4">Valor</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-zinc-50/70 dark:hover:bg-[#18181B]/70">
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                        tx.type === 'receita'
                          ? 'bg-emerald-100 dark:bg-emerald-500/20 text-[#047857] dark:text-[#10B981]'
                          : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {tx.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                    {tx.description}
                  </td>
                  <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300">{tx.category}</td>
                  <td className="py-3 px-4 text-zinc-400 font-mono tabular-nums">{tx.date}</td>
                  <td
                    className={`py-3 px-4 font-black tabular-nums ${
                      tx.type === 'receita'
                        ? 'text-[#047857] dark:text-[#10B981]'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {tx.type === 'receita' ? '+' : '-'}€
                    {Number(tx.amount).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenEditTx(tx)}
                        className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-zinc-500 dark:text-zinc-300 hover:text-[#047857] dark:hover:text-[#10B981] cursor-pointer"
                        title="Editar valor"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestDeleteTx(tx)}
                        className="p-1 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded text-zinc-400 hover:text-rose-600 cursor-pointer"
                        title="Remover valor"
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
