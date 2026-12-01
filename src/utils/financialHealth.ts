export interface FinancialHealthAnalysis {
  score: number; // 0 to 100
  label: string;
  status: 'critical' | 'fragile' | 'moderate' | 'healthy' | 'excellent';
  summary: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  factors: {
    marginScore: number; // Max 35
    marginPercent: number;
    breakevenScore: number; // Max 30
    cushionPercent: number;
    paybackScore: number; // Max 20
    paybackMonths: number | null;
    fixedCostScore: number; // Max 15
    fixedCostRatio: number; // Fixed costs / revenue %
    penaltyReason?: string;
  };
  strictAudit: {
    marginPass: boolean;
    cushionPass: boolean;
    paybackPass: boolean;
    fixedCostPass: boolean;
    severityLabel: string;
  };
}

export function sanitizeNonNegativeNumber(value: unknown, fallback = 0): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

export interface FinancialComputedMetrics {
  price: number;
  clientsCount: number;
  unitCost: number;
  fixedCosts: number;
  initialInvestment: number;
  revenue: number;
  variableCosts: number;
  totalCosts: number;
  estimatedProfit: number;
  unitContribution: number;
  breakEvenClients: number;
  profitMarginPercent: number;
  paybackMonths: number | null;
}

export function computeFinancialMetrics(input: {
  averagePrice?: number;
  expectedClients?: number;
  unitCost?: number;
  fixedCosts?: number;
  initialInvestment?: number;
}): FinancialComputedMetrics {
  const price = sanitizeNonNegativeNumber(input.averagePrice, 0);
  const clientsCount = Math.floor(sanitizeNonNegativeNumber(input.expectedClients, 0));
  const unitCost = sanitizeNonNegativeNumber(input.unitCost, 0);
  const fixedCosts = sanitizeNonNegativeNumber(input.fixedCosts, 0);
  const initialInvestment = sanitizeNonNegativeNumber(input.initialInvestment, 0);

  const revenue = price * clientsCount;
  const variableCosts = unitCost * clientsCount;
  const totalCosts = fixedCosts + variableCosts;
  const estimatedProfit = revenue - totalCosts;
  const unitContribution = price - unitCost;
  const breakEvenClients = unitContribution > 0 ? Math.ceil(fixedCosts / unitContribution) : 0;
  const profitMarginPercent = revenue > 0 ? (estimatedProfit / revenue) * 100 : 0;
  const paybackMonths =
    estimatedProfit > 0 && initialInvestment > 0 ? initialInvestment / estimatedProfit : null;

  return {
    price,
    clientsCount,
    unitCost,
    fixedCosts,
    initialInvestment,
    revenue,
    variableCosts,
    totalCosts,
    estimatedProfit,
    unitContribution,
    breakEvenClients,
    profitMarginPercent,
    paybackMonths,
  };
}

/**
 * Avaliação Financeira Rigorosa e Exigente (0 a 100%)
 * Aplica os critérios reais de risco de mercado, auditoria bancária e capital de risco:
 * - Lucro negativo ou zero: estritamente 0% a 15% (Crítico).
 * - Sem pontos base gratuitos apenas por ter lucro de 1 euro.
 * - Margem líquida < 10% é considerada zona de perigo operacional (máx. 45 pts no score total).
 * - Proximidade perigosa do break-even (< 20% de folga) é penalizada.
 * - Alavancagem operacional: Custos fixos elevados (> 55% da receita) reduzem a nota.
 */
export function calculateProfitPositivity(
  rawRevenue: number,
  rawTotalCosts: number,
  rawFixedCosts: number,
  rawUnitContribution: number,
  rawClients: number,
  rawInitialInvestment: number
): FinancialHealthAnalysis {
  const revenue = sanitizeNonNegativeNumber(rawRevenue, 0);
  const totalCosts = sanitizeNonNegativeNumber(rawTotalCosts, 0);
  const fixedCosts = sanitizeNonNegativeNumber(rawFixedCosts, 0);
  const unitContribution = Number.isFinite(rawUnitContribution) ? rawUnitContribution : 0;
  const clients = sanitizeNonNegativeNumber(rawClients, 0);
  const initialInvestment = sanitizeNonNegativeNumber(rawInitialInvestment, 0);

  const estimatedProfit = revenue - totalCosts;
  const marginPercent = revenue > 0 ? (estimatedProfit / revenue) * 100 : 0;
  const breakEvenClients = unitContribution > 0 ? Math.ceil(fixedCosts / unitContribution) : 0;
  const paybackMonths = estimatedProfit > 0 && initialInvestment > 0 ? initialInvestment / estimatedProfit : null;
  const fixedCostRatio = revenue > 0 ? (fixedCosts / revenue) * 100 : 100;

  // 1. Caso de Faturação Nula
  if (revenue <= 0 || clients <= 0) {
    return {
      score: 0,
      label: '0% — Sem Atividade Comercial',
      status: 'critical',
      summary: 'Ainda não existem clientes nem faturação gerada. O negócio está inativo ou em fase de planeamento prévio.',
      colorClass: 'text-slate-600',
      bgClass: 'bg-slate-100',
      borderClass: 'border-slate-300',
      factors: {
        marginScore: 0,
        marginPercent: 0,
        breakevenScore: 0,
        cushionPercent: 0,
        paybackScore: 0,
        paybackMonths: null,
        fixedCostScore: 0,
        fixedCostRatio: 100,
      },
      strictAudit: {
        marginPass: false,
        cushionPass: false,
        paybackPass: false,
        fixedCostPass: false,
        severityLabel: 'Inativo',
      },
    };
  }

  // 2. Caso de Prejuízo Operacional (Lucro Negativo)
  if (estimatedProfit <= 0) {
    const coverage = totalCosts > 0 ? Math.max(0, revenue / totalCosts) : 0;
    // Escala muito estrita para prejuízo: 0 a 14%
    const score = Math.min(14, Math.max(0, Math.round(coverage * 14)));
    const deficit = Math.abs(estimatedProfit);

    return {
      score,
      label: `${score}% — Prejuízo Operacional Crítico`,
      status: 'critical',
      summary: `Atenção: A empresa perde ${deficit.toLocaleString('pt-PT')} €/mês. As despesas totais (${totalCosts.toLocaleString('pt-PT')} €) são maiores que a receita (${revenue.toLocaleString('pt-PT')} €). O negócio fecha em défice todos os meses. São necessários pelo menos ${breakEvenClients} clientes apenas para cobrir custos e não falir.`,
      colorClass: 'text-rose-600',
      bgClass: 'bg-rose-50',
      borderClass: 'border-rose-300',
      factors: {
        marginScore: 0,
        marginPercent: Math.round(marginPercent * 10) / 10,
        breakevenScore: 0,
        cushionPercent: breakEvenClients > 0 ? Math.round(((clients - breakEvenClients) / breakEvenClients) * 100) : -100,
        paybackScore: 0,
        paybackMonths: null,
        fixedCostScore: 0,
        fixedCostRatio: Math.round(fixedCostRatio),
        penaltyReason: 'Operação em défice mensal (queima de liquidez contínua).',
      },
      strictAudit: {
        marginPass: false,
        cushionPass: false,
        paybackPass: false,
        fixedCostPass: false,
        severityLabel: 'Reprovado nos 4 Testes',
      },
    };
  }

  // 3. Lucro Positivo — Aplicação de Critérios Rigorosos (Sem pontuações gratuitas)

  // A. PILAR 1: Margem Líquida Real (0 a 35 pontos)
  // Exigência:
  // < 6%: 2 a 5 pts (margem microscópica, perigo iminente)
  // 6% a 12%: 6 a 12 pts (margem fraca)
  // 12% a 22%: 13 a 22 pts (margem razoável)
  // 22% a 35%: 23 a 30 pts (boa margem comercial)
  // > 35%: 31 a 35 pts (excelência de valor acrescentado)
  let marginScore = 0;
  if (marginPercent < 6) {
    marginScore = Math.max(2, (marginPercent / 6) * 5);
  } else if (marginPercent < 12) {
    marginScore = 6 + ((marginPercent - 6) / 6) * 6;
  } else if (marginPercent < 22) {
    marginScore = 13 + ((marginPercent - 12) / 10) * 9;
  } else if (marginPercent < 35) {
    marginScore = 23 + ((marginPercent - 22) / 13) * 7;
  } else {
    marginScore = Math.min(35, 31 + ((marginPercent - 35) / 20) * 4);
  }

  // B. PILAR 2: Colchão de Segurança face ao Break-even (0 a 30 pontos)
  // Exigência:
  // Se clients <= breakEven: 0
  // Folga < 15%: 2 a 5 pts (se perder 1 cliente entra em prejuízo)
  // Folga 15% a 40%: 6 a 15 pts (vulnerabilidade sazonal)
  // Folga 40% a 80%: 16 a 24 pts (segurança boa)
  // Folga > 80%: 25 a 30 pts (almofada operacional sólida)
  let breakevenScore = 0;
  let cushionPercent = 0;
  if (breakEvenClients > 0) {
    cushionPercent = Math.round(((clients - breakEvenClients) / breakEvenClients) * 100);
    if (cushionPercent <= 0) {
      breakevenScore = 0;
    } else if (cushionPercent < 15) {
      breakevenScore = 2 + (cushionPercent / 15) * 4;
    } else if (cushionPercent < 40) {
      breakevenScore = 6 + ((cushionPercent - 15) / 25) * 9;
    } else if (cushionPercent < 80) {
      breakevenScore = 16 + ((cushionPercent - 40) / 40) * 8;
    } else {
      breakevenScore = Math.min(30, 25 + ((cushionPercent - 80) / 70) * 5);
    }
  } else {
    breakevenScore = 30;
    cushionPercent = 100;
  }

  // C. PILAR 3: Velocidade de Payback / Retorno de Capital (0 a 20 pontos)
  // Exigência:
  // Payback > 36 meses: 2 a 4 pts
  // Payback 24 a 36 meses: 5 a 8 pts
  // Payback 12 a 24 meses: 9 a 13 pts
  // Payback 6 a 12 meses: 14 a 17 pts
  // Payback < 6 meses ou sem dívida pesada: 18 a 20 pts
  let paybackScore = 16;
  if (paybackMonths !== null) {
    if (paybackMonths <= 4) paybackScore = 20;
    else if (paybackMonths <= 8) paybackScore = 17;
    else if (paybackMonths <= 12) paybackScore = 14;
    else if (paybackMonths <= 18) paybackScore = 11;
    else if (paybackMonths <= 24) paybackScore = 8;
    else if (paybackMonths <= 36) paybackScore = 5;
    else paybackScore = 2;
  } else if (initialInvestment <= 0) {
    paybackScore = 16;
  }

  // D. PILAR 4: Resiliência de Custos Fixos / Alavancagem (0 a 15 pontos)
  // Exigência:
  // Se custos fixos representam > 65% da faturação: 1 a 3 pts (estrutura rígida, alto risco)
  // 50% a 65%: 4 a 7 pts
  // 35% a 50%: 8 a 11 pts
  // 20% a 35%: 12 a 13 pts
  // < 20%: 14 a 15 pts (estrutura super leve e resiliente)
  let fixedCostScore = 0;
  if (fixedCostRatio > 65) {
    fixedCostScore = Math.max(1, 3 - ((fixedCostRatio - 65) / 20) * 2);
  } else if (fixedCostRatio > 50) {
    fixedCostScore = 4 + ((65 - fixedCostRatio) / 15) * 3;
  } else if (fixedCostRatio > 35) {
    fixedCostScore = 8 + ((50 - fixedCostRatio) / 15) * 3;
  } else if (fixedCostRatio > 20) {
    fixedCostScore = 12 + ((35 - fixedCostRatio) / 15) * 1.5;
  } else {
    fixedCostScore = 14 + Math.min(1, (20 - fixedCostRatio) / 20);
  }

  // Soma bruta das 4 categorias rigorosas
  let rawScore = Math.round(marginScore + breakevenScore + paybackScore + fixedCostScore);

  // PENALIZAÇÕES E TRAVÕES DE SEGURANÇA POR ALTO RISCO:
  let penaltyReason: string | undefined = undefined;

  // Travão 1: Se a margem for inferior a 10%, a pontuação máxima é limitada a 44%
  if (marginPercent < 10) {
    if (rawScore > 44) {
      rawScore = 44;
      penaltyReason = 'Pontuação limitada a 44%: Margem líquida inferior a 10% deixa o negócio sem margem para imprevistos.';
    }
  }

  // Travão 2: Se a folga face ao break-even for inferior a 20%, pontuação limitada a 48%
  if (cushionPercent < 20) {
    if (rawScore > 48) {
      rawScore = 48;
      penaltyReason = 'Pontuação limitada a 48%: Operação a menos de 20% acima do ponto de equilíbrio (alto risco de défice).';
    }
  }

  // Travão 3: Para atingir 80%+ (Excelente), a empresa tem obrigatoriamente de ter:
  // Margem líquida >= 20% E Colchão >= 40% E Payback <= 18 meses
  if (rawScore >= 80) {
    const failsEliteCriteria = marginPercent < 20 || cushionPercent < 40 || (paybackMonths !== null && paybackMonths > 18);
    if (failsEliteCriteria) {
      rawScore = 76;
      penaltyReason = 'Classificação de topo (80%+) requer margem líquida superior a 20% e folga de pelo menos 40% acima do break-even.';
    }
  }

  const score = Math.min(100, Math.max(15, rawScore));

  const marginPass = marginPercent >= 18;
  const cushionPass = cushionPercent >= 35;
  const paybackPass = paybackMonths === null || paybackMonths <= 18;
  const fixedCostPass = fixedCostRatio <= 50;

  const passedTestsCount = [marginPass, cushionPass, paybackPass, fixedCostPass].filter(Boolean).length;

  let label = '';
  let status: 'critical' | 'fragile' | 'moderate' | 'healthy' | 'excellent' = 'moderate';
  let summary = '';
  let colorClass = '';
  let bgClass = '';
  let borderClass = '';

  if (score >= 80) {
    status = 'excellent';
    label = `${score}% — Rentabilidade Robusta & Segura (Excecional)`;
    summary = `Negócio altamente lucrativo e resiliente. Apresenta uma margem líquida expressiva de ${marginPercent.toFixed(1)}%, opera com uma folga confortável de +${cushionPercent}% sobre os custos e recupera o investimento em ritmo acelerado. Superou os testes mais exigentes de viabilidade.`;
    colorClass = 'text-emerald-700';
    bgClass = 'bg-emerald-50';
    borderClass = 'border-emerald-300';
  } else if (score >= 65) {
    status = 'healthy';
    label = `${score}% — Rentabilidade Positiva e Consolidada`;
    summary = `O negócio tem boa saúde económica com margem de ${marginPercent.toFixed(1)}% e lucro de ${estimatedProfit.toLocaleString('pt-PT')} €/mês. Opera com folga de segurança acima do break-even (+${cushionPercent}%), apresentando estabilidade operacional satisfatória.`;
    colorClass = 'text-teal-700';
    bgClass = 'bg-teal-50';
    borderClass = 'border-teal-300';
  } else if (score >= 45) {
    status = 'moderate';
    label = `${score}% — Lucro Positivo mas Vulnerável (Moderado)`;
    summary = `O negócio gera lucro (${estimatedProfit.toLocaleString('pt-PT')} €/mês), mas a margem é modesta (${marginPercent.toFixed(1)}%) ou o colchão face ao ponto de equilíbrio é sensível (+${cushionPercent}%). Qualquer quebra de procura ou aumento imprevisto de custos pode colocar a operação em risco.`;
    colorClass = 'text-amber-800';
    bgClass = 'bg-amber-50';
    borderClass = 'border-amber-300';
  } else {
    status = 'fragile';
    label = `${score}% — Lucro Frágil / Limiar de Alto Risco`;
    summary = `A empresa mal consegue cobrir os seus custos. A margem é muito reduzida (${marginPercent.toFixed(1)}%) e está excessivamente perto do ponto de equilíbrio (${clients} clientes vs ${breakEvenClients} do break-even). É imperativo aumentar preços, reduzir despesas fixas ou acelerar vendas.`;
    colorClass = 'text-orange-800';
    bgClass = 'bg-orange-50';
    borderClass = 'border-orange-300';
  }

  return {
    score,
    label,
    status,
    summary,
    colorClass,
    bgClass,
    borderClass,
    factors: {
      marginScore: Math.round(marginScore),
      marginPercent: Math.round(marginPercent * 10) / 10,
      breakevenScore: Math.round(breakevenScore),
      cushionPercent,
      paybackScore: Math.round(paybackScore),
      paybackMonths: paybackMonths !== null ? Math.round(paybackMonths * 10) / 10 : null,
      fixedCostScore: Math.round(fixedCostScore),
      fixedCostRatio: Math.round(fixedCostRatio),
      penaltyReason,
    },
    strictAudit: {
      marginPass,
      cushionPass,
      paybackPass,
      fixedCostPass,
      severityLabel: `${passedTestsCount}/4 Testes de Rigor Aprovados`,
    },
  };
}
