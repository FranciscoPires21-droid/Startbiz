import React from 'react';
import {
  ShoppingBag,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  ClientItem,
  FinancialTransaction,
  ProductItem,
} from '../../types';

interface QuickSaleAndCashflowGridProps {
  products: ProductItem[];
  clients: ClientItem[];
  transactions: FinancialTransaction[];
  salesCount: number;
  selectedProduct: ProductItem | undefined;
  saleProductId: string;
  setSaleProductId: (id: string) => void;
  saleQuantity: number;
  setSaleQuantity: (qty: number) => void;
  saleClientId: string;
  setSaleClientId: (id: string) => void;
  saleFeedback: { type: 'ok' | 'err'; text: string } | null;
  onSubmitRealSale: (e: React.FormEvent) => void;
  realSummary: {
    totalRevenue: number;
    totalExpenses: number;
    netCashflow: number;
  };
  showTxForm: boolean;
  setShowTxForm: (v: boolean) => void;
  txType: 'receita' | 'despesa';
  setTxType: (t: 'receita' | 'despesa') => void;
  txDescription: string;
  setTxDescription: (d: string) => void;
  txCategory: string;
  setTxCategory: (c: string) => void;
  txAmount: number;
  setTxAmount: (a: number) => void;
  onSubmitTx: (e: React.FormEvent) => void;
  onAddTransaction?: boolean;
  onDeleteTransaction?: boolean;
  onRequestDeleteTx: (id: string) => void;
}

export const QuickSaleAndCashflowGrid: React.FC<QuickSaleAndCashflowGridProps> = ({
  products,
  clients,
  transactions,
  salesCount,
  selectedProduct,
  setSaleProductId,
  saleQuantity,
  setSaleQuantity,
  saleClientId,
  setSaleClientId,
  saleFeedback,
  onSubmitRealSale,
  realSummary,
  showTxForm,
  setShowTxForm,
  txType,
  setTxType,
  txDescription,
  setTxDescription,
  txCategory,
  setTxCategory,
  txAmount,
  setTxAmount,
  onSubmitTx,
  onAddTransaction,
  onDeleteTransaction,
  onRequestDeleteTx,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Registar Venda Real */}
      <div className="lg:col-span-5 bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
              Registar Venda Real
            </h2>
          </div>
          <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 tabular-nums">
            {salesCount} {salesCount === 1 ? 'venda' : 'vendas'}
          </span>
        </div>

        {products.length === 0 ? (
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 space-y-1">
            <p className="font-bold text-zinc-700 dark:text-zinc-100">Sem produtos no catálogo</p>
            <p>Adiciona itens em Gerir Stock para registar vendas com dedução automática de stock.</p>
          </div>
        ) : (
          <form onSubmit={onSubmitRealSale} className="space-y-3">
            <div>
              <label className="text-[11px] font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
                Produto ou Serviço
              </label>
              <select
                value={selectedProduct?.id || ''}
                onChange={(e) => setSaleProductId(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#18181B] text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-hidden focus:border-[#047857] dark:focus:border-[#10B981]"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — €{p.price}
                    {p.type === 'Produto' ? ` (${p.stock} un.)` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
                  Quantidade
                </label>
                <input
                  type="number"
                  min={1}
                  max={
                    selectedProduct?.type === 'Produto'
                      ? Math.max(1, selectedProduct.stock)
                      : 999
                  }
                  value={saleQuantity}
                  onChange={(e) => setSaleQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#18181B] text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-hidden tabular-nums focus:border-[#047857] dark:focus:border-[#10B981]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
                  Cliente (opcional)
                </label>
                <select
                  value={saleClientId}
                  onChange={(e) => setSaleClientId(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold text-zinc-900 dark:text-zinc-100 outline-hidden focus:border-[#047857] dark:focus:border-[#10B981]"
                >
                  <option value="">Cliente ocasional</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedProduct && (
              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-between text-xs tabular-nums">
                <span className="text-emerald-900 dark:text-emerald-200 font-semibold">
                  Total da venda:
                </span>
                <span className="font-extrabold text-[#047857] dark:text-[#10B981]">
                  €{(selectedProduct.price * saleQuantity).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
                  {' · '}
                  Lucro €{((selectedProduct.price - selectedProduct.unitCost) * saleQuantity).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
                </span>
              </div>
            )}

            {saleFeedback && (
              <div
                className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                  saleFeedback.type === 'ok'
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-200'
                }`}
              >
                {saleFeedback.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{saleFeedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={
                !selectedProduct ||
                (selectedProduct.type === 'Produto' && selectedProduct.stock <= 0)
              }
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] disabled:opacity-40 text-white dark:text-[#032217] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150"
            >
              <Plus className="w-4 h-4" />
              <span>Confirmar Venda &amp; Atualizar Stock</span>
            </button>
          </form>
        )}
      </div>

      {/* Fluxo Real de Caixa & Transações */}
      <div className="lg:col-span-7 bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div>
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
              Caixa Real &amp; Movimentos
            </h2>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Receitas e despesas efetivamente registadas.
            </p>
          </div>
          {onAddTransaction && (
            <button
              type="button"
              onClick={() => setShowTxForm(!showTxForm)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-[#18181B] hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
              <span>{showTxForm ? 'Fechar' : 'Novo Movimento'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 tabular-nums">
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">
              Receitas Reais
            </span>
            <span className="text-base sm:text-lg font-extrabold text-[#047857] dark:text-[#10B981]">
              €{realSummary.totalRevenue.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">
              Despesas Reais
            </span>
            <span className="text-base sm:text-lg font-extrabold text-rose-600 dark:text-rose-400">
              €{realSummary.totalExpenses.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">
              Saldo Atual
            </span>
            <span
              className={`text-base sm:text-lg font-extrabold ${
                realSummary.netCashflow >= 0
                  ? 'text-zinc-900 dark:text-zinc-50'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              €{realSummary.netCashflow.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {showTxForm && (
          <form
            onSubmit={onSubmitTx}
            className="p-3.5 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-12 gap-2.5"
          >
            <select
              value={txType}
              onChange={(e) => setTxType(e.target.value as 'receita' | 'despesa')}
              className="sm:col-span-3 min-h-[38px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#111113] text-xs font-bold text-zinc-900 dark:text-zinc-100"
            >
              <option value="receita">Receita</option>
              <option value="despesa">Despesa</option>
            </select>
            <input
              type="text"
              required
              placeholder="Descrição..."
              value={txDescription}
              onChange={(e) => setTxDescription(e.target.value)}
              className="sm:col-span-4 min-h-[38px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#111113] text-xs font-semibold text-zinc-900 dark:text-zinc-100"
            />
            <input
              type="text"
              placeholder="Categoria"
              value={txCategory}
              onChange={(e) => setTxCategory(e.target.value)}
              className="sm:col-span-2 min-h-[38px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#111113] text-xs text-zinc-900 dark:text-zinc-100"
            />
            <input
              type="number"
              min={0.01}
              step="0.01"
              required
              placeholder="€"
              value={txAmount || ''}
              onChange={(e) => setTxAmount(parseFloat(e.target.value) || 0)}
              className="sm:col-span-2 min-h-[38px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#111113] text-xs font-bold text-zinc-900 dark:text-zinc-100 tabular-nums"
            />
            <button
              type="submit"
              className="sm:col-span-1 min-h-[38px] rounded-lg bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#032217] font-bold text-xs flex items-center justify-center cursor-pointer"
              title="Adicionar"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>
        )}

        {transactions.length === 0 ? (
          <p className="text-xs text-zinc-400 py-4 text-center">
            Ainda não existem movimentos financeiros registados.
          </p>
        ) : (
          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {transactions.slice(0, 12).map((tx) => (
              <div
                key={tx.id}
                className="p-2.5 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0 flex items-center gap-2.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase shrink-0 ${
                      tx.type === 'receita'
                        ? 'bg-emerald-100 dark:bg-emerald-500/20 text-[#047857] dark:text-[#10B981]'
                        : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {tx.type}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-zinc-900 dark:text-zinc-100 truncate">
                      {tx.description}
                    </p>
                    <span className="text-[10px] text-zinc-400">
                      {tx.category} · {tx.date}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-extrabold tabular-nums ${
                      tx.type === 'receita'
                        ? 'text-[#047857] dark:text-[#10B981]'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {tx.type === 'receita' ? '+' : '-'}€
                    {Number(tx.amount).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
                  </span>
                  {onDeleteTransaction && (
                    <button
                      type="button"
                      onClick={() => onRequestDeleteTx(tx.id)}
                      className="p-1.5 text-zinc-400 hover:text-rose-500 cursor-pointer"
                      title="Remover movimento"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
