import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Check,
  DollarSign,
  HelpCircle,
  Target,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { CompanyProfile } from '../types';

interface CompanyAuditSessionProps {
  profile: CompanyProfile;
}

interface TestQuestion {
  id: string;
  category: 'Problema' | 'Cliente' | 'Produto' | 'Diferenciação' | 'Preço' | 'Finanças' | 'Marketing';
  question: string;
  description: string;
}

const AUDIT_QUESTIONS: TestQuestion[] = [
  {
    id: 'problema',
    category: 'Problema',
    question: 'Existe uma dor ou necessidade clara e urgente que o cliente quer resolver?',
    description: 'Negócios bem-sucedidos resolvem problemas urgentes pelos quais as pessoas já estão dispostas a pagar.',
  },
  {
    id: 'cliente',
    category: 'Cliente',
    question: 'O teu cliente ideal está bem identificado e sabes exatamente onde o encontrar?',
    description: 'Definição precisa de idade, profissão, hábitos de consumo e canais onde o teu cliente passa o seu tempo.',
  },
  {
    id: 'produto',
    category: 'Produto',
    question: 'A tua oferta é simples de entender e entrega um benefício tangível desde o início?',
    description: 'Evita ofertas complicadas. O cliente deve perceber o benefício da tua solução em menos de 10 segundos.',
  },
  {
    id: 'diferenciacao',
    category: 'Diferenciação',
    question: 'Consegues explicar em 1 frase o teu diferencial em relação à concorrência?',
    description: 'Uma Proposta Única de Venda (USP) nítida impede que sejas obrigado a competir apenas dando descontos.',
  },
  {
    id: 'preco',
    category: 'Preço',
    question: 'O teu preço reflete o valor gerado e permite uma margem de lucro saudável?',
    description: 'Cobrar pouco cria sobrecarga de trabalho sem lucro suficiente para reinvestir ou remunerar o fundador.',
  },
  {
    id: 'financas',
    category: 'Finanças',
    question: 'A tua receita prevista cobre os custos fixos mensais com folga de segurança?',
    description: 'Ponto de equilíbrio realista com capacidade para suportar meses sazonais ou de menor faturação.',
  },
  {
    id: 'marketing',
    category: 'Marketing',
    question: 'Tens pelo menos um canal estruturado e contínuo de atração de clientes?',
    description: 'Não depender apenas de recomendações espontâneas para manter a faturação mensal previsível.',
  },
];

export const CompanyAuditSession: React.FC<CompanyAuditSessionProps> = ({
  profile,
}) => {
  const { financials } = profile;

  // Respostas do teste de stresse (sim = 14pts, parcial = 8pts, nao = 2pts)
  const [answers, setAnswers] = useState<Record<string, 'yes' | 'partial' | 'no'>>({
    problema: profile.problemSolved.trim() ? 'yes' : 'partial',
    cliente: profile.targetAudience.trim() ? 'yes' : 'partial',
    produto: profile.productService.trim() ? 'yes' : 'partial',
    diferenciacao: profile.brand.slogan.trim() ? 'yes' : 'partial',
    preco: financials.averagePrice > 0 ? 'yes' : 'partial',
    financas: financials.expectedClients * financials.averagePrice > financials.fixedCosts ? 'yes' : 'no',
    marketing: profile.marketingChannels.length > 0 ? 'yes' : 'partial',
  });

  // Cálculos financeiros reais
  const revenue = financials.averagePrice * financials.expectedClients;
  const variableCosts = financials.unitCost * financials.expectedClients;
  const totalCosts = financials.fixedCosts + variableCosts;
  const estimatedProfit = revenue - totalCosts;
  const unitContribution = financials.averagePrice - financials.unitCost;
  const breakEvenClients =
    unitContribution > 0 ? Math.ceil(financials.fixedCosts / unitContribution) : 0;

  // Cálculo do Índice de Preparação (0 a 100)
  const preparationIndex = useMemo(() => {
    let score = 0;
    AUDIT_QUESTIONS.forEach((q) => {
      const a = answers[q.id];
      if (a === 'yes') score += 14.28;
      else if (a === 'partial') score += 7.14;
      else score += 2;
    });
    return Math.min(100, Math.max(10, Math.round(score)));
  }, [answers]);

  // Pontos Fortes e Atenções dinâmicas
  const strengths = useMemo(() => {
    const list: string[] = [];
    if (answers.cliente === 'yes') list.push('Boa definição do público-alvo e clareza de mercado.');
    if (answers.problema === 'yes') list.push('Problema de mercado bem delimitado com proposta de valor.');
    if (answers.preco === 'yes' && estimatedProfit > 0) list.push(`Margem positiva com lucro estimado de ${estimatedProfit.toLocaleString('pt-PT')} €/mês.`);
    if (answers.diferenciacao === 'yes') list.push('Proposta diferenciadora clara face aos concorrentes diretos.');
    if (list.length === 0) list.push('Início de estruturação com bases definidas para validar.');
    return list;
  }, [answers, estimatedProfit]);

  const concerns = useMemo(() => {
    const list: string[] = [];
    if (answers.financas !== 'yes' || estimatedProfit <= 0) {
      list.push(`Custos fixos (${financials.fixedCosts}€) exigem pelo menos ${breakEvenClients} vendas/mês para cobrir despesas.`);
    }
    if (answers.marketing !== 'yes') {
      list.push('Canais de captação ainda dependentes de boca a boca ou sem escala previsível.');
    }
    if (answers.preco === 'no') {
      list.push('Preço médio pode estar subavaliado em relação ao esforço e custos de entrega.');
    }
    if (list.length === 0) {
      list.push('Manter monitorização semanal do fluxo de caixa e retenção de clientes.');
    }
    return list;
  }, [answers, financials, breakEvenClients, estimatedProfit]);

  const nextPriority = useMemo(() => {
    if (answers.cliente !== 'yes') {
      return {
        title: 'Validar o Cliente Prioritário',
        desc: 'Conversar com 3 a 5 potenciais compradores para afinar a oferta antes de investir em publicidade.',
        tab: 'client',
      };
    }
    if (answers.financas !== 'yes' || estimatedProfit <= 0) {
      return {
        title: 'Ajustar o Preço e Ponto de Equilíbrio',
        desc: 'Rever o preço médio ou cortar despesas fixas para garantir margem de segurança desde o primeiro mês.',
        tab: 'finances',
      };
    }
    if (answers.marketing !== 'yes') {
      return {
        title: 'Ativar Canal Prioritário de Marketing',
        desc: 'Lançar a primeira campanha focada para os 50 primeiros clientes nos canais escolhidos.',
        tab: 'marketing',
      };
    }
    return {
      title: 'Formalizar o Plano Executivo',
      desc: 'Exportar o plano de empresa estruturado e dar início à execução no terreno.',
      tab: 'plan',
    };
  }, [answers, estimatedProfit]);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-6 overflow-x-hidden">
      {/* Cabeçalho limpo */}
      <div className="bg-white dark:bg-[#0D1B3A] rounded-2xl border border-slate-200 dark:border-[#1E3461] p-5 shadow-xs flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#102247] border border-slate-200 dark:border-[#1E3461] text-slate-700 dark:text-cyan-400 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Testar Negócio
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 mt-0.5">
            7 critérios para validar antes de lançar.
          </p>
        </div>
      </div>

      {/* Cartão de Resultado: Índice de Preparação */}
      <div className="bg-white dark:bg-[#0D1B3A] rounded-2xl border border-slate-200 dark:border-[#1E3461] p-5 sm:p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-100 dark:border-[#1E3461] pb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 block">
              Resultado
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1 flex items-baseline gap-2 tabular-nums">
              <span>Preparação</span>
              <span className="text-indigo-600 dark:text-cyan-400">{preparationIndex} / 100</span>
            </h2>
          </div>

          <div className="w-full sm:w-48 space-y-2 shrink-0">
            <div className="w-full h-3.5 bg-slate-100 dark:bg-[#102247] rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-[#1E3461]">
              <div
                className="h-full bg-gradient-to-r from-indigo-600 to-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${preparationIndex}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-400 dark:text-slate-300 font-medium block text-right">
              {preparationIndex >= 75 ? 'Pronto' : 'A melhorar'}
            </span>
          </div>
        </div>

        {/* 3 Blocos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 1. Pontos Fortes */}
          <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 space-y-2.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-xs font-extrabold text-emerald-950 dark:text-white uppercase tracking-wide">
                Pontos Fortes
              </h3>
            </div>
            <ul className="space-y-1.5">
              {strengths.map((str, idx) => (
                <li key={idx} className="text-xs text-emerald-900 dark:text-slate-200 leading-snug flex items-start gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Atenção */}
          <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 space-y-2.5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h3 className="text-xs font-extrabold text-amber-950 dark:text-white uppercase tracking-wide">
                Atenção
              </h3>
            </div>
            <ul className="space-y-1.5">
              {concerns.map((con, idx) => (
                <li key={idx} className="text-xs text-amber-900 dark:text-slate-200 leading-snug flex items-start gap-2">
                  <span className="text-amber-600 dark:text-amber-400 font-bold">!</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Próxima Prioridade */}
          <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-[#102247] border border-indigo-200 dark:border-[#1E3461] space-y-2.5">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              <h3 className="text-xs font-extrabold text-indigo-950 dark:text-white uppercase tracking-wide">
                Prioridade
              </h3>
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              → {nextPriority.title}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {nextPriority.desc}
            </p>
          </div>
        </div>
      </div>

      {/* As 7 Áreas de Avaliação Interativa */}
      <div className="bg-white dark:bg-[#0D1B3A] rounded-2xl border border-slate-200 dark:border-[#1E3461] p-5 sm:p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
          7 Critérios
        </h2>

        <div className="space-y-3">
          {AUDIT_QUESTIONS.map((q) => {
            const currentAns = answers[q.id];
            return (
              <div
                key={q.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-[#1E3461] bg-slate-50/50 dark:bg-[#102247] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-200/70 dark:bg-[#0D1B3A] text-slate-700 dark:text-cyan-300 inline-block">
                    {q.category}
                  </span>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {q.question}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => setAnswers({ ...answers, [q.id]: 'yes' })}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentAns === 'yes'
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-white dark:bg-[#0D1B3A] text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-[#1E3461]'
                    }`}
                  >
                    Sim
                  </button>
                  <button
                    onClick={() => setAnswers({ ...answers, [q.id]: 'partial' })}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentAns === 'partial'
                        ? 'bg-amber-500 text-white shadow-2xs'
                        : 'bg-white dark:bg-[#0D1B3A] text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-[#1E3461]'
                    }`}
                  >
                    Parcial
                  </button>
                  <button
                    onClick={() => setAnswers({ ...answers, [q.id]: 'no' })}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentAns === 'no'
                        ? 'bg-rose-600 text-white shadow-2xs'
                        : 'bg-white dark:bg-[#0D1B3A] text-slate-600 dark:text-slate-200 border border-slate-200 dark:border-[#1E3461]'
                    }`}
                  >
                    Não
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
