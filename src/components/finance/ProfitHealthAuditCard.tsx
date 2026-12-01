import React, { useState } from 'react';
import {
  Activity,
  Award,
  ShieldCheck,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react';
import { FinancialHealthAnalysis } from '../../utils/financialHealth';

interface ProfitHealthAuditCardProps {
  health: FinancialHealthAnalysis;
  initialInvestment: number;
}

export const ProfitHealthAuditCard: React.FC<ProfitHealthAuditCardProps> = ({
  health,
  initialInvestment,
}) => {
  const [showAuditBreakdown, setShowAuditBreakdown] = useState(false);

  return (
    <div
      id="section-profit-positivity"
      className="bg-white dark:bg-[#111113] p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#047857] dark:text-[#10B981] mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span>Auditoria Financeira · 0 a 100%</span>
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
            Índice de Positividade e Rigor do Lucro
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Avalia se a estrutura de preços e custos cumpre critérios sólidos de rentabilidade.
          </p>
        </div>

        <div className="text-left sm:text-right sm:shrink-0">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
            Viabilidade
          </span>
          <span className={`text-3xl sm:text-4xl font-black font-mono tabular-nums ${health.colorClass}`}>
            {health.score}%
          </span>
        </div>
      </div>

      <div className={`p-5 rounded-xl border ${health.borderClass} ${health.bgClass} space-y-3`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
              <span>Diagnóstico</span>
              <span aria-hidden="true">·</span>
              <span>{health.strictAudit.severityLabel}</span>
            </div>
            <h3 className={`text-base sm:text-lg font-extrabold ${health.colorClass} flex items-center gap-2`}>
              {health.status === 'excellent' && <Award className="w-5 h-5 text-emerald-600 shrink-0" />}
              {health.status === 'healthy' && <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />}
              {(health.status === 'moderate' ||
                health.status === 'fragile' ||
                health.status === 'critical') && (
                <AlertTriangle className="w-5 h-5 shrink-0" />
              )}
              <span>{health.label}</span>
            </h3>
          </div>
          <div className="flex items-baseline gap-1 text-zinc-900 tabular-nums">
            <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight">
              {health.score}
            </span>
            <span className="text-xl font-bold text-zinc-500">/ 100%</span>
          </div>
        </div>

        <div className="w-full bg-zinc-200/90 rounded-full h-3 overflow-hidden p-0.5">
          <div
            className={`h-full rounded-full transition-[width] duration-300 ease-out ${
              health.score >= 80
                ? 'bg-emerald-500'
                : health.score >= 65
                ? 'bg-teal-500'
                : health.score >= 45
                ? 'bg-amber-500'
                : health.score >= 25
                ? 'bg-orange-500'
                : 'bg-rose-500'
            }`}
            style={{ width: `${Math.max(4, health.score)}%` }}
          />
        </div>

        <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-medium">
          {health.summary}
        </p>

        {health.factors.penaltyReason && (
          <div className="p-3 bg-white/85 rounded-lg border border-amber-300/80 text-xs text-amber-900 font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{health.factors.penaltyReason}</span>
          </div>
        )}

        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowAuditBreakdown((prev) => !prev)}
            className="text-xs font-bold text-zinc-700 hover:text-zinc-900 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>
              {showAuditBreakdown ? 'Ocultar critérios detalhados' : 'Ver 4 critérios detalhados'}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                showAuditBreakdown ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {showAuditBreakdown && (
          <div className="pt-3 border-t border-black/10 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs tabular-nums">
            <div
              className={`p-2 rounded-lg border ${
                health.strictAudit.marginPass
                  ? 'bg-emerald-500/15 border-emerald-300 text-emerald-950'
                  : 'bg-rose-500/15 border-rose-300 text-rose-950'
              }`}
            >
              <span className="block text-[10px] font-bold uppercase">1. Margem ≥ 18%</span>
              <span className="font-extrabold">
                {health.factors.marginPercent}%{' '}
                {health.strictAudit.marginPass ? '✓ Aprovado' : '✗ Insuficiente'}
              </span>
            </div>
            <div
              className={`p-2 rounded-lg border ${
                health.strictAudit.cushionPass
                  ? 'bg-emerald-500/15 border-emerald-300 text-emerald-950'
                  : 'bg-rose-500/15 border-rose-300 text-rose-950'
              }`}
            >
              <span className="block text-[10px] font-bold uppercase">2. Folga Break-even ≥ 35%</span>
              <span className="font-extrabold">
                +{health.factors.cushionPercent}%{' '}
                {health.strictAudit.cushionPass ? '✓ Aprovado' : '✗ No Limite'}
              </span>
            </div>
            <div
              className={`p-2 rounded-lg border ${
                health.strictAudit.paybackPass
                  ? 'bg-emerald-500/15 border-emerald-300 text-emerald-950'
                  : 'bg-rose-500/15 border-rose-300 text-rose-950'
              }`}
            >
              <span className="block text-[10px] font-bold uppercase">3. Payback ≤ 18 Meses</span>
              <span className="font-extrabold">
                {health.factors.paybackMonths ? `${health.factors.paybackMonths}m` : '0€'}{' '}
                {health.strictAudit.paybackPass ? '✓ Aprovado' : '✗ Lento'}
              </span>
            </div>
            <div
              className={`p-2 rounded-lg border ${
                health.strictAudit.fixedCostPass
                  ? 'bg-emerald-500/15 border-emerald-300 text-emerald-950'
                  : 'bg-rose-500/15 border-rose-300 text-rose-950'
              }`}
            >
              <span className="block text-[10px] font-bold uppercase">4. Custos Fixos ≤ 50%</span>
              <span className="font-extrabold">
                {health.factors.fixedCostRatio}%{' '}
                {health.strictAudit.fixedCostPass ? '✓ Aprovado' : '✗ Pesados'}
              </span>
            </div>
          </div>
        )}
      </div>

      {showAuditBreakdown && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
          <div className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  1. Margem Líquida
                </span>
                <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-200">
                  {health.factors.marginScore} / 35 pts
                </span>
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {health.factors.marginPercent}% de Margem
              </h4>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full"
                style={{ width: `${(health.factors.marginScore / 35) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  2. Colchão Break-even
                </span>
                <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-200">
                  {health.factors.breakevenScore} / 30 pts
                </span>
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {health.factors.cushionPercent >= 0
                  ? `+${health.factors.cushionPercent}% de folga`
                  : `${health.factors.cushionPercent}% (défice)`}
              </h4>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-teal-500 h-full rounded-full"
                style={{ width: `${(health.factors.breakevenScore / 30) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  3. Payback Capital
                </span>
                <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-200">
                  {health.factors.paybackScore} / 20 pts
                </span>
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {health.factors.paybackMonths !== null
                  ? `${health.factors.paybackMonths} Meses`
                  : initialInvestment <= 0
                  ? '0€ Investido'
                  : 'Sem retorno'}
              </h4>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-zinc-600 dark:bg-zinc-400 h-full rounded-full"
                style={{ width: `${(health.factors.paybackScore / 20) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-zinc-50 dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  4. Custos Fixos
                </span>
                <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-200">
                  {health.factors.fixedCostScore} / 15 pts
                </span>
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {health.factors.fixedCostRatio}% da Receita
              </h4>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-amber-500 h-full rounded-full"
                style={{ width: `${(health.factors.fixedCostScore / 15) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
