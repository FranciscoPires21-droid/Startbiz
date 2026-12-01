import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import { MonthlyForecast } from '../../types';

interface FinancialChartsSectionProps {
  chart1Data: { name: string; valor: number; fill: string }[];
  chart2Data: { name: string; value: number; color: string }[];
  chart3Data: { mes: string; clientes: number; receita: number; lucro: number }[];
  forecasts: MonthlyForecast[];
  price: number;
  revenue: number;
  totalCosts: number;
  estimatedProfit: number;
  variableCosts: number;
  fixedCosts: number;
  onForecastChange: (index: number, newClients: number) => void;
}

export const FinancialChartsSection: React.FC<FinancialChartsSectionProps> = ({
  chart1Data,
  chart2Data,
  chart3Data,
  forecasts,
  price,
  revenue,
  totalCosts,
  estimatedProfit,
  variableCosts,
  fixedCosts,
  onForecastChange,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Gráfico 1: Receita vs Custos vs Lucro */}
      <div className="lg:col-span-6 bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="border-b border-zinc-100 dark:border-zinc-800 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Simulação Mensal
          </span>
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Receita vs Custos vs Lucro
          </h3>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart1Data} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#52525b33" />
              <XAxis dataKey="name" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
              <YAxis tick={{ fill: '#a1a1aa', fontSize: 11 }} tickFormatter={(val) => `${val}€`} />
              <Tooltip
                formatter={(value) => [`${(Number(value) || 0).toLocaleString('pt-PT')} €`, 'Valor']}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #27272a',
                  backgroundColor: '#111113',
                  color: '#fff',
                }}
              />
              <Bar dataKey="valor" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-zinc-100 dark:border-zinc-800 tabular-nums">
          <div>
            <span className="text-zinc-400 block">Receita</span>
            <span className="font-bold text-[#047857] dark:text-[#10B981]">
              {revenue.toLocaleString('pt-PT')} €
            </span>
          </div>
          <div>
            <span className="text-zinc-400 block">Custos Totais</span>
            <span className="font-bold text-rose-600 dark:text-rose-400">
              {totalCosts.toLocaleString('pt-PT')} €
            </span>
          </div>
          <div>
            <span className="text-zinc-400 block">Lucro Líquido</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100">
              {estimatedProfit.toLocaleString('pt-PT')} €
            </span>
          </div>
        </div>
      </div>

      {/* Gráfico 2: Distribuição dos Custos */}
      <div className="lg:col-span-6 bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="border-b border-zinc-100 dark:border-zinc-800 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Estrutura
          </span>
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
            Distribuição dos Custos
          </h3>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chart2Data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }: { name?: string; percent?: number }) =>
                  `${name ? name.split(' ')[1] : ''} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
              >
                {chart2Data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${(Number(value) || 0).toLocaleString('pt-PT')} €`, 'Custo']}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #27272a',
                  backgroundColor: '#111113',
                  color: '#fff',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center text-xs pt-2 border-t border-zinc-100 dark:border-zinc-800 tabular-nums">
          <div>
            <span className="text-zinc-400 block">Custos Variáveis</span>
            <span className="font-bold text-amber-600 dark:text-amber-400">
              {variableCosts.toLocaleString('pt-PT')} €
            </span>
          </div>
          <div>
            <span className="text-zinc-400 block">Custos Fixos</span>
            <span className="font-bold text-[#047857] dark:text-[#10B981]">
              {fixedCosts.toLocaleString('pt-PT')} €
            </span>
          </div>
        </div>
      </div>

      {/* Gráfico 3: Crescimento mensal */}
      <div className="lg:col-span-12 bg-white dark:bg-[#111113] p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Projeção 6 Meses
            </span>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
              Previsão de Crescimento Mensal (Clientes &amp; Faturação)
            </h3>
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            Altera a previsão de clientes de cada mês abaixo
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {forecasts.map((f, idx) => (
            <div
              key={f.month}
              className="p-3 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800"
            >
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase block mb-1">
                {f.month}
              </label>
              <input
                type="number"
                min="0"
                step="5"
                value={f.clients}
                onChange={(e) => onForecastChange(idx, parseInt(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 font-bold text-sm bg-white dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 tabular-nums"
              />
              <span className="text-[10px] text-zinc-400 block mt-1 tabular-nums">
                Prev: {(f.clients * price).toLocaleString('pt-PT')}€
              </span>
            </div>
          ))}
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chart3Data} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#52525b33" />
              <XAxis dataKey="mes" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
              <YAxis
                yAxisId="left"
                tick={{ fill: '#a1a1aa', fontSize: 11 }}
                tickFormatter={(val) => `${val}`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: '#a1a1aa', fontSize: 11 }}
                tickFormatter={(val) => `${val}€`}
              />
              <Tooltip
                formatter={(val, name) => [
                  name === 'receita' ? `${(Number(val) || 0).toLocaleString('pt-PT')} €` : Number(val) || 0,
                  name === 'receita' ? 'Receita Prevista' : 'Nº de Clientes',
                ]}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #27272a',
                  backgroundColor: '#111113',
                  color: '#fff',
                }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="clientes"
                name="Clientes"
                stroke="#71717a"
                strokeWidth={2.5}
                activeDot={{ r: 7 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="receita"
                name="receita"
                stroke="#10b981"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
