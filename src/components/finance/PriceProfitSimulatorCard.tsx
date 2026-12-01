import React from 'react';
import {
  Sliders,
  Package,
  ArrowDownToLine,
  Zap,
} from 'lucide-react';
import { ProductItem } from '../../types';
import { SCALE_PRESETS } from '../../data/companyOptions';

interface PriceProfitSimulatorCardProps {
  price: number;
  clientsCount: number;
  unitCost: number;
  fixedCosts: number;
  revenue: number;
  variableCosts: number;
  estimatedProfit: number;
  breakEvenClients: number;
  profitMargin: string;
  unitContribution: number;
  paybackMonths: string;
  products: ProductItem[];
  monthlyPayroll: number;
  onPriceChange: (val: number) => void;
  onClientsChange: (val: number) => void;
  onUnitCostChange: (val: number) => void;
  onFixedCostsChange: (val: number) => void;
  onImportCatalogAverage: () => void;
  onImportSingleProduct: (id: string) => void;
  onSyncPayrollToFixed: () => void;
  onApplyScalePreset: (preset: (typeof SCALE_PRESETS)[number]) => void;
}

export const PriceProfitSimulatorCard: React.FC<PriceProfitSimulatorCardProps> = ({
  price,
  clientsCount,
  unitCost,
  fixedCosts,
  revenue,
  variableCosts,
  estimatedProfit,
  breakEvenClients,
  profitMargin,
  unitContribution,
  paybackMonths,
  products,
  monthlyPayroll,
  onPriceChange,
  onClientsChange,
  onUnitCostChange,
  onFixedCostsChange,
  onImportCatalogAverage,
  onImportSingleProduct,
  onSyncPayrollToFixed,
  onApplyScalePreset,
}) => {
  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3.5 gap-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-50">
              Simulador de Preços &amp; Custos
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {products.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={onImportCatalogAverage}
                  className="min-h-[34px] px-3 py-1 rounded-lg bg-zinc-100 dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Package className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                  <span>Usar Média do Stock</span>
                </button>
                <select
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) onImportSingleProduct(e.target.value);
                  }}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 text-[11px] font-bold cursor-pointer"
                >
                  <option value="">Importar produto...</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (€{p.price} / custo €{p.unitCost})
                    </option>
                  ))}
                </select>
              </>
            )}

            {monthlyPayroll > 0 && (
              <button
                type="button"
                onClick={onSyncPayrollToFixed}
                className="min-h-[34px] px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-[#047857] dark:text-[#10B981] border border-emerald-200 dark:border-emerald-500/30 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" />
                <span>Incluir Salários (€{monthlyPayroll})</span>
              </button>
            )}
          </div>
        </div>

        {/* 1-Click Scale Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 inline-flex items-center gap-1 mr-1">
            <Zap className="w-3 h-3 text-[#047857] dark:text-[#10B981]" />
            <span>Cenário Rápido:</span>
          </span>
          {SCALE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApplyScalePreset(preset)}
              className="px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer transition-colors duration-150"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Preço Médio */}
          <div className="space-y-2 bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase text-zinc-600 dark:text-zinc-300">
                Preço Médio (€)
              </label>
              <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {price} €
              </span>
            </div>
            <input
              id="slider-price"
              type="range"
              min="1"
              max="200"
              step="1"
              value={price}
              onChange={(e) => onPriceChange(Number(e.target.value))}
              className="w-full accent-[#047857] dark:accent-[#10B981] cursor-pointer"
            />
            <div className="flex items-center gap-2">
              <input
                id="number-price"
                type="number"
                min="0"
                step="0.5"
                value={price}
                onChange={(e) => onPriceChange(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-bold bg-white dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 tabular-nums"
              />
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                €/venda
              </span>
            </div>
          </div>

          {/* Clientes Esperados */}
          <div className="space-y-2 bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase text-zinc-600 dark:text-zinc-300">
                Clientes / Mês
              </label>
              <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {clientsCount}
              </span>
            </div>
            <input
              id="slider-clients"
              type="range"
              min="0"
              max="500"
              step="5"
              value={clientsCount}
              onChange={(e) => onClientsChange(Number(e.target.value))}
              className="w-full accent-[#047857] dark:accent-[#10B981] cursor-pointer"
            />
            <div className="flex items-center gap-2">
              <input
                id="number-clients"
                type="number"
                min="0"
                step="1"
                value={clientsCount}
                onChange={(e) => onClientsChange(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-bold bg-white dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 tabular-nums"
              />
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                clientes
              </span>
            </div>
          </div>

          {/* Custo Unitário */}
          <div className="space-y-2 bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase text-zinc-600 dark:text-zinc-300">
                Custo por Produto (€)
              </label>
              <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {unitCost} €
              </span>
            </div>
            <input
              id="slider-unit-cost"
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={unitCost}
              onChange={(e) => onUnitCostChange(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="flex items-center gap-2">
              <input
                id="number-unit-cost"
                type="number"
                min="0"
                step="0.5"
                value={unitCost}
                onChange={(e) => onUnitCostChange(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-bold bg-white dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 tabular-nums"
              />
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                €/unidade
              </span>
            </div>
          </div>

          {/* Custos Fixos Mensais */}
          <div className="space-y-2 bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase text-zinc-600 dark:text-zinc-300">
                Custos Fixos (€)
              </label>
              <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {fixedCosts} €
              </span>
            </div>
            <input
              id="slider-fixed-costs"
              type="range"
              min="0"
              max="5000"
              step="50"
              value={fixedCosts}
              onChange={(e) => onFixedCostsChange(Number(e.target.value))}
              className="w-full accent-[#047857] dark:accent-[#10B981] cursor-pointer"
            />
            <div className="flex items-center gap-2">
              <input
                id="number-fixed-costs"
                type="number"
                min="0"
                step="25"
                value={fixedCosts}
                onChange={(e) => onFixedCostsChange(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-bold bg-white dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 tabular-nums"
              />
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                €/mês
              </span>
            </div>
          </div>
        </div>

        {/* Resumo dos Cálculos */}
        <div className="bg-zinc-950 dark:bg-[#09090B] border border-zinc-800 text-white rounded-xl p-4 text-xs space-y-2 tabular-nums">
          <div className="flex items-center justify-between text-zinc-400 border-b border-zinc-800 pb-2">
            <span className="font-bold uppercase tracking-wider">Resumo do Modelo Mensal</span>
            <span className="text-[#10B981] font-semibold">Tempo real</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div>
              <span className="text-zinc-400 block">Receita = Preço × Clientes:</span>
              <p className="text-[#10B981] font-bold text-sm">
                {price}€ × {clientsCount} = {revenue.toLocaleString('pt-PT')}€
              </p>
            </div>
            <div>
              <span className="text-zinc-400 block">Custos Variáveis = Custo Unit. × Clientes:</span>
              <p className="text-amber-400 font-bold text-sm">
                {unitCost}€ × {clientsCount} = {variableCosts.toLocaleString('pt-PT')}€
              </p>
            </div>
            <div>
              <span className="text-zinc-400 block">Lucro = Receita - Variáveis - Fixos:</span>
              <p
                className={`font-bold text-sm ${
                  estimatedProfit >= 0 ? 'text-[#10B981]' : 'text-rose-400'
                }`}
              >
                {revenue} - {variableCosts} - {fixedCosts} = {estimatedProfit.toLocaleString('pt-PT')}€
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cartões de Resumo Rápido */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
        <div className="bg-white dark:bg-[#111113] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-[11px] font-bold uppercase text-zinc-400 block">
            Ponto de Equilíbrio
          </span>
          <p className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-0.5">
            {breakEvenClients} clientes
          </p>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
            Mínimo para não ter prejuízo
          </span>
        </div>

        <div className="bg-white dark:bg-[#111113] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-[11px] font-bold uppercase text-zinc-400 block">
            Margem Líquida
          </span>
          <p className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-0.5">
            {profitMargin}%
          </p>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
            Percentagem de lucro da receita
          </span>
        </div>

        <div className="bg-white dark:bg-[#111113] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-[11px] font-bold uppercase text-zinc-400 block">
            Margem de Contribuição
          </span>
          <p className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-0.5">
            {unitContribution} € / un.
          </p>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
            Sobra por venda para custos fixos
          </span>
        </div>

        <div className="bg-white dark:bg-[#111113] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-[11px] font-bold uppercase text-zinc-400 block">
            Retorno do Investimento
          </span>
          <p className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-0.5">
            {paybackMonths} meses
          </p>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
            Recuperação do capital inicial
          </span>
        </div>
      </div>
    </div>
  );
};
