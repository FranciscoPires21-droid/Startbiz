import React, { useState } from 'react';
import {
  Printer,
  Download,
  Copy,
  Share2,
  Check,
  Building2,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Package,
  Users,
  Target,
  FileText,
  Calendar,
  Layers,
  ArrowRight,
  Sparkles,
  MapPin,
  Palette,
  Megaphone,
  Presentation,
} from 'lucide-react';
import { CompanyProfile } from '../types';
import { COLOR_PRESETS, STYLE_CONFIGS } from '../data/brandTemplates';
import { DynamicIcon } from './DynamicIcon';

interface BusinessPlanViewProps {
  profile: CompanyProfile;
}

export const BusinessPlanView: React.FC<BusinessPlanViewProps> = ({ profile }) => {
  const { financials, brand } = profile;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Cálculos do modelo financeiro mensal
  const revenue = financials.averagePrice * financials.expectedClients;
  const variableCosts = financials.unitCost * financials.expectedClients;
  const totalCosts = financials.fixedCosts + variableCosts;
  const estimatedProfit = revenue - totalCosts;
  const profitMargin = revenue > 0 ? ((estimatedProfit / revenue) * 100).toFixed(1) : '0';
  const unitContribution = financials.averagePrice - financials.unitCost;
  const breakEvenClients =
    unitContribution > 0 ? Math.ceil(financials.fixedCosts / unitContribution) : 0;

  // Dados operacionais reais da empresa
  const products = profile.products || [];
  const team = profile.team || [];
  const totalPayroll = team.reduce((s, m) => s + (Number(m.monthlySalary) || 0), 0);
  const transactions = profile.transactions || [];
  const realRevenue = transactions
    .filter((t) => t.type === 'receita')
    .reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const realExpenses = transactions
    .filter((t) => t.type === 'despesa')
    .reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const realCashflow = realRevenue - realExpenses;
  const goals = profile.goals || [];
  const activeGoals = goals.filter((g) => !g.isCompleted);

  const companyName = profile.name || 'A Minha Empresa';

  const handlePrint = () => {
    window.print();
  };

  const handleCopyFullPlan = () => {
    const productLines =
      products.length > 0
        ? products
            .slice(0, 6)
            .map((p) => `- ${p.name} (${p.type}): €${p.price}`)
            .join('\n')
        : '- Oferta principal: ' + (profile.productService || 'A definir');

    const goalLines =
      goals.length > 0
        ? goals
            .slice(0, 5)
            .map(
              (g) =>
                `- [${g.isCompleted ? 'Concluído' : 'Em curso'}] ${g.title} (${g.currentValue}/${g.targetValue} ${g.unit} · Prazo: ${g.deadline})`
            )
            .join('\n')
        : '- Validar os primeiros 10 clientes e estruturar operação.';

    const text = `
=========================================
PLANO DE NEGÓCIO EXECUTIVO — ${companyName}
StartBiz: Da ideia ao negócio.
=========================================

1. RESUMO EXECUTIVO
Nome: ${companyName}
Setor de Atividade: ${profile.businessArea || 'Geral'}
Localização / Modelo: ${profile.location || 'Não especificado'}
Proposta de Valor: ${profile.productService || 'Solução estruturada'}
Problema Resolvido: ${profile.problemSolved || 'Dor de mercado prioritária'}

2. CATÁLOGO & PRODUTOS/SERVIÇOS (${products.length} itens)
${productLines}

3. PÚBLICO-ALVO & EQUIPA
Perfil Prioritário: ${profile.targetAudience || 'Clientes prioritários do setor'}
Equipa Atual: ${team.length} elemento(s) · Folha salarial mensal: €${totalPayroll.toLocaleString('pt-PT')}

4. IDENTIDADE DA MARCA
Nome: ${companyName}
Slogan: ${brand.slogan || 'Da ideia ao negócio.'}
Estilo Visual: ${brand.style}
Paleta: ${brand.colors}

5. MODELO FINANCEIRO & CAIXA REAL
Preço Médio de Venda: ${financials.averagePrice} €
Volume Mensal Estimado: ${financials.expectedClients} clientes/mês
Receita Mensal Prevista: ${revenue.toLocaleString('pt-PT')} €
Custos Totais Previstos: ${totalCosts.toLocaleString('pt-PT')} €
Lucro Líquido Estimado: ${estimatedProfit.toLocaleString('pt-PT')} €/mês (Margem: ${profitMargin}%)
Ponto de Equilíbrio: ${breakEvenClients} vendas/mês
Caixa Real Registada: Receitas €${realRevenue.toLocaleString('pt-PT')} | Despesas €${realExpenses.toLocaleString('pt-PT')} | Saldo €${realCashflow.toLocaleString('pt-PT')}

6. ESTRATÉGIA DE MARKETING
Canais Prioritários: ${profile.marketingChannels?.join(', ') || 'Instagram, WhatsApp Business e Parcerias'}
Campanhas Ativas: ${(profile.campaigns || []).length}

7. OBJETIVOS ESTRATÉGICOS & PLANO DE AÇÃO
${goalLines}

Gerado via StartBiz — Da ideia ao negócio.
`.trim();

    navigator.clipboard.writeText(text);
    setCopiedKey('full-plan');
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleShareSummary = () => {
    const summaryText = `Plano executivo da ${companyName} (${profile.businessArea}). Previsão mensal de ${revenue.toLocaleString('pt-PT')}€ com ${financials.expectedClients} clientes/mês. Criado no StartBiz.`;
    navigator.clipboard.writeText(summaryText);
    setCopiedKey('summary');
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-6 overflow-x-hidden">
      {/* Cabeçalho limpo */}
      <div className="print:hidden bg-white dark:bg-[#0D1B3A] rounded-2xl border border-slate-200 dark:border-[#1E3461] p-5 shadow-xs flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-[#102247] border border-blue-100 dark:border-[#1E3461] text-blue-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Plano de Negócio
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 mt-0.5">
            Documento vivo sincronizado com catálogo, equipa, caixa real e objetivos.
          </p>
        </div>
      </div>

      {/* Barra de Ações Rápidas (oculta na impressão) */}
      <div className="print:hidden bg-white dark:bg-[#0D1B3A] p-5 rounded-2xl border border-slate-200 dark:border-[#1E3461] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Exportar Documento
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleCopyFullPlan}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-[#1E3461] bg-white dark:bg-[#102247] hover:bg-slate-50 dark:hover:bg-[#162d5c] text-slate-700 dark:text-white font-bold text-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            {copiedKey === 'full-plan' ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copiar Plano</span>
              </>
            )}
          </button>

          <button
            onClick={handleShareSummary}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-[#1E3461] bg-white dark:bg-[#102247] hover:bg-slate-50 dark:hover:bg-[#162d5c] text-slate-700 dark:text-white font-bold text-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            {copiedKey === 'summary' ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>Partilhar</span>
              </>
            )}
          </button>

          <button
            id="btn-export-plan"
            onClick={handlePrint}
            className="min-h-[42px] px-5 py-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / PDF</span>
          </button>
        </div>
      </div>

      {/* DOCUMENTO EXECUTIVO (Dark mode friendly + print crisp white) */}
      <div className="bg-white dark:bg-[#0D1B3A] print:bg-white rounded-3xl border border-slate-200 dark:border-[#1E3461] p-6 sm:p-10 shadow-sm space-y-9 print:border-none print:shadow-none print:p-0 print:text-black">
        {/* Capa / Topo do Documento */}
        <header className="border-b-2 border-slate-900 dark:border-[#1E3461] print:border-slate-900 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-indigo-700 dark:text-cyan-400 print:text-indigo-700">
              <Sparkles className="w-4 h-4" />
              <span>StartBiz • Documento Estratégico Oficial</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white print:text-black tracking-tight">
              {companyName}
            </h1>
            <p className="text-slate-500 dark:text-slate-300 print:text-slate-600 font-medium text-sm">
              {brand.slogan || 'Da ideia ao negócio.'}
            </p>
          </div>

          <div className="text-left sm:text-right text-xs text-slate-500 dark:text-slate-300 print:text-slate-600 space-y-1 font-mono tabular-nums">
            <p><strong>Setor:</strong> {profile.businessArea || 'Serviços'}</p>
            {profile.location && <p><strong>Local:</strong> {profile.location}</p>}
            <p><strong>Data:</strong> {new Date().toLocaleDateString('pt-PT')}</p>
          </div>
        </header>

        {/* 1. Resumo Executivo */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E3461] print:border-slate-200 pb-2">
            <span className="w-6 h-6 rounded bg-slate-900 dark:bg-sky-500 print:bg-slate-900 text-white text-xs font-bold flex items-center justify-center font-mono">
              01
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-900 dark:text-white print:text-black">
              Resumo Executivo
            </h2>
          </div>
          <p className="text-slate-700 dark:text-slate-200 print:text-slate-800 text-sm leading-relaxed">
            A <strong>{companyName}</strong> é uma empresa em operação e crescimento no setor de{' '}
            <strong>{profile.businessArea || 'serviços'}</strong>
            {profile.location ? `, com base em ${profile.location}` : ''}.{' '}
            {profile.description ||
              'O seu objetivo é entregar uma solução direta, acessível e de elevada qualidade no mercado, respondendo à procura real dos clientes.'}
          </p>
        </section>

        {/* 2. Ideia, Proposta de Valor & Catálogo */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E3461] print:border-slate-200 pb-2">
            <span className="w-6 h-6 rounded bg-slate-900 dark:bg-sky-500 print:bg-slate-900 text-white text-xs font-bold flex items-center justify-center font-mono">
              02
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-900 dark:text-white print:text-black">
              Proposta de Valor &amp; Catálogo ({products.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] print:border-slate-200 space-y-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block tracking-wider">
                O que a empresa vende
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white print:text-black">
                {profile.productService || 'Produto ou serviço especializado'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] print:border-slate-200 space-y-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block tracking-wider">
                Problema que resolve no mercado
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white print:text-black">
                {profile.problemSolved || 'Elimina perdas de tempo e soluções ineficientes do mercado tradicional.'}
              </p>
            </div>
          </div>

          {products.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-2">
              <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-cyan-300 block tracking-wider">
                Principais Itens em Catálogo
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {products.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-white dark:bg-[#0D1B3A] border border-slate-200 dark:border-[#1E3461]"
                  >
                    <span className="font-bold text-slate-900 dark:text-white print:text-black truncate">
                      {item.name}
                    </span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0 ml-2">
                      €{item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 3. Público-Alvo & Equipa */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E3461] print:border-slate-200 pb-2">
            <span className="w-6 h-6 rounded bg-slate-900 dark:bg-sky-500 print:bg-slate-900 text-white text-xs font-bold flex items-center justify-center font-mono">
              03
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-900 dark:text-white print:text-black">
              Público-Alvo &amp; Equipa
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 p-5 rounded-xl bg-indigo-50/50 dark:bg-[#102247] print:bg-slate-50 border border-indigo-100 dark:border-[#1E3461] space-y-2">
              <span className="text-[10px] font-bold uppercase text-indigo-700 dark:text-cyan-300 block tracking-wider">
                Perfil do Cliente Ideal
              </span>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 print:text-black leading-relaxed font-medium">
                {profile.targetAudience || 'Consumidores e profissionais que valorizam rapidez, rigor e comodidade na contratação.'}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1 tabular-nums">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block tracking-wider">
                Equipa Operacional
              </span>
              <p className="text-xl font-black text-slate-900 dark:text-white print:text-black">
                {team.length} {team.length === 1 ? 'elemento' : 'elementos'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                Folha salarial: €{totalPayroll.toLocaleString('pt-PT')}/mês
              </p>
            </div>
          </div>
        </section>

        {/* 4. Identidade da Marca */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E3461] print:border-slate-200 pb-2">
            <span className="w-6 h-6 rounded bg-slate-900 dark:bg-sky-500 print:bg-slate-900 text-white text-xs font-bold flex items-center justify-center font-mono">
              04
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-900 dark:text-white print:text-black">
              Identidade da Marca
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block">Slogan Oficial</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white print:text-black italic">
                &ldquo;{brand.slogan || 'Da ideia ao negócio.'}&rdquo;
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block">Estilo Visual</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white print:text-black">
                {brand.style}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block">Cores da Marca</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white print:text-black capitalize">
                {brand.colors.replace('-', ' & ')}
              </p>
            </div>
          </div>
        </section>

        {/* 5. Modelo Financeiro Consolidado + Caixa Real */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E3461] print:border-slate-200 pb-2">
            <span className="w-6 h-6 rounded bg-slate-900 dark:bg-sky-500 print:bg-slate-900 text-white text-xs font-bold flex items-center justify-center font-mono">
              05
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-900 dark:text-white print:text-black">
              Modelo Financeiro &amp; Caixa Real
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block">Preço Médio</span>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white print:text-black">{financials.averagePrice} €</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block">Receita Prevista</span>
              <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">{revenue.toLocaleString('pt-PT')} €/mês</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block">Custos Totais</span>
              <p className="text-lg font-extrabold text-rose-700 dark:text-rose-400">{totalCosts.toLocaleString('pt-PT')} €/mês</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-300 block">Lucro Estimado</span>
              <p className="text-lg font-extrabold text-indigo-700 dark:text-cyan-300">{estimatedProfit.toLocaleString('pt-PT')} €/mês</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 tabular-nums">
            <div className="p-4 bg-slate-50 dark:bg-[#102247] print:bg-slate-50 rounded-xl border border-slate-200 dark:border-[#1E3461] text-xs text-slate-600 dark:text-slate-200 leading-relaxed">
              <strong>Ponto de Equilíbrio:</strong> São necessárias <strong>{breakEvenClients} vendas/mês</strong> a {financials.averagePrice}€ para cobrir custos fixos de {financials.fixedCosts}€. Margem prevista: <strong>{profitMargin}%</strong>.
            </div>
            <div className="p-4 bg-slate-50 dark:bg-[#102247] print:bg-slate-50 rounded-xl border border-slate-200 dark:border-[#1E3461] text-xs text-slate-600 dark:text-slate-200 leading-relaxed">
              <strong>Caixa Real ({transactions.length} movimentos):</strong> Receitas <strong>€{realRevenue.toLocaleString('pt-PT')}</strong> · Despesas <strong>€{realExpenses.toLocaleString('pt-PT')}</strong> · Saldo <strong>€{realCashflow.toLocaleString('pt-PT')}</strong>.
            </div>
          </div>
        </section>

        {/* 6. Estratégia de Marketing */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E3461] print:border-slate-200 pb-2">
            <span className="w-6 h-6 rounded bg-slate-900 dark:bg-sky-500 print:bg-slate-900 text-white text-xs font-bold flex items-center justify-center font-mono">
              06
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-900 dark:text-white print:text-black">
              Estratégia de Marketing &amp; Vendas
            </h2>
          </div>
          <p className="text-slate-700 dark:text-slate-200 print:text-slate-800 text-xs sm:text-sm leading-relaxed">
            Canais ativos: <strong>{profile.marketingChannels?.join(', ') || 'Instagram, WhatsApp Business e Parcerias'}</strong>.{' '}
            Ativação centrada em apresentação de portfólio, prova social e canal direto para conversão.
          </p>
        </section>

        {/* 7. Objetivos Estratégicos & Plano de Ação */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-[#1E3461] print:border-slate-200 pb-2">
            <span className="w-6 h-6 rounded bg-slate-900 dark:bg-sky-500 print:bg-slate-900 text-white text-xs font-bold flex items-center justify-center font-mono">
              07
            </span>
            <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-900 dark:text-white print:text-black">
              Objetivos Estratégicos ({activeGoals.length} ativos) &amp; Plano 30 Dias
            </h2>
          </div>

          {goals.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {goals.slice(0, 6).map((goal) => {
                const pct = goal.targetValue > 0 ? Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100)) : 0;
                return (
                  <div
                    key={goal.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#102247] print:bg-slate-50 border border-slate-200 dark:border-[#1E3461] flex items-center justify-between gap-3 text-xs tabular-nums"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 dark:text-white print:text-black truncate">{goal.title}</p>
                      <p className="text-slate-500 dark:text-slate-300 text-[11px]">Prazo: {goal.deadline}</p>
                    </div>
                    <span className="font-black text-indigo-700 dark:text-cyan-300 shrink-0">
                      {goal.isCompleted ? 'Concluído' : `${pct}%`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-[#1E3461] bg-slate-50 dark:bg-[#102247] print:bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-cyan-300 tracking-wider block">
                Dias 01 a 10
              </span>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white print:text-black">Estruturação &amp; Marca</h3>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc pl-4 leading-relaxed">
                <li>Finalizar identidade visual e logotipo.</li>
                <li>Criar catálogo e WhatsApp Business.</li>
                <li>Montar tabela de custos fixos.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-[#1E3461] bg-slate-50 dark:bg-[#102247] print:bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider block">
                Dias 11 a 20
              </span>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white print:text-black">Validação &amp; Contactos</h3>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc pl-4 leading-relaxed">
                <li>Apresentar proposta a 10 contactos quentes.</li>
                <li>Ajustar preço e detalhes da entrega.</li>
                <li>Fechar as 3 primeiras encomendas/contratos.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-[#1E3461] bg-slate-50 dark:bg-[#102247] print:bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400 tracking-wider block">
                Dias 21 a 30
              </span>
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white print:text-black">Lançamento &amp; Prova Social</h3>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc pl-4 leading-relaxed">
                <li>Campanha para os 50 primeiros clientes.</li>
                <li>Recolher primeiros testemunhos reais.</li>
                <li>Reinvestir primeiros lucros no canal que mais converteu.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Assinatura / Rodapé */}
        <footer className="pt-8 border-t border-slate-200 dark:border-[#1E3461] print:border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-300">
          <span>StartBiz — Da ideia ao negócio.</span>
          <span>Plano de Negócio Confidencial • {companyName}</span>
        </footer>
      </div>
    </div>
  );
};
