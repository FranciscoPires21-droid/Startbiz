import {
  AchievementDefinition,
  AchievementId,
  CalendarTargetView,
  CompanyProfile,
  ScheduledCalendarBlock,
} from '../types';
import {
  ESSENTIAL_TASK_IDS,
  getTaskBlockDefinition,
  getTodayDayIndex,
} from '../data/calendarTasks';

export interface DepartmentProgress {
  id: string;
  name: string;
  percent: number;
  completedSteps: number;
  totalSteps: number;
  nextAction: string;
  targetView: CalendarTargetView;
}

export interface PriorityActionItem {
  id: string;
  title: string;
  reason: string;
  urgency: 'alta' | 'media' | 'normal';
  targetView?: CalendarTargetView;
  calendarInstanceId?: string;
}

export interface BusinessAlert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  targetView?: CalendarTargetView;
}

export type BusinessHealthStatusLabel =
  | 'Em Configuração'
  | 'Em Estruturação'
  | 'Pronta a Lançar'
  | 'Em Operação';

export interface RealFinancialSummary {
  hasRealData: boolean;
  totalRevenue: number;
  totalExpenses: number;
  netCashflow: number;
  salesCount: number;
  salesTotalRevenue: number;
  salesTotalProfit: number;
  monthlyPayroll: number;
  marketingBudgetTotal: number;
}

export interface CompanyProgressReport {
  overallProgress: number;
  businessStatus: BusinessHealthStatusLabel;
  departments: DepartmentProgress[];
  weeklyCalendarStats: {
    total: number;
    completed: number;
    percent: number;
    todayPending: ScheduledCalendarBlock[];
    upcomingPending: ScheduledCalendarBlock[];
  };
  realFinancials: RealFinancialSummary;
  nowActions: PriorityActionItem[];
  alerts: BusinessAlert[];
}

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  {
    id: 'first_identity',
    title: 'Identidade Definida',
    description: 'Preencheu o nome, setor e proposta base da empresa.',
    iconName: 'Building2',
    category: 'Fundação',
    coinReward: 20,
  },
  {
    id: 'calendar_built',
    title: 'Agenda Estratégica Pronta',
    description: 'Distribuiu todos os blocos essenciais no calendário semanal.',
    iconName: 'Calendar',
    category: 'Organização',
    coinReward: 40,
  },
  {
    id: 'first_calendar_task',
    title: 'Primeiro Bloco Executado',
    description: 'Concluiu a primeira tarefa planeada no calendário.',
    iconName: 'Check',
    category: 'Organização',
    coinReward: 15,
  },
  {
    id: 'brand_created',
    title: 'Marca com Identidade',
    description: 'Definiu slogan, estilo visual ou logótipo oficial.',
    iconName: 'Palette',
    category: 'Marca',
    coinReward: 25,
  },
  {
    id: 'first_product',
    title: 'Primeiro Produto/Serviço',
    description: 'Adicionou pelo menos 1 item ao catálogo e stock.',
    iconName: 'Package',
    category: 'Produto',
    coinReward: 20,
  },
  {
    id: 'first_client',
    title: 'Primeiro Cliente Registado',
    description: 'Registou o primeiro contacto na base de clientes.',
    iconName: 'Users',
    category: 'Clientes',
    coinReward: 20,
  },
  {
    id: 'marketing_plan',
    title: 'Plano de Marketing Ativo',
    description: 'Configurou canais sociais ou lançou a 1ª campanha.',
    iconName: 'Megaphone',
    category: 'Marketing',
    coinReward: 25,
  },
  {
    id: 'first_sale',
    title: 'Primeira Venda Registada',
    description: 'Registou a primeira venda real ou receita confirmada.',
    iconName: 'DollarSign',
    category: 'Vendas',
    coinReward: 35,
  },
  {
    id: 'five_sales_pro',
    title: 'Ritmo Comercial (5 Vendas)',
    description: 'Registou 5 ou mais vendas reais com controlo de faturação.',
    iconName: 'TrendingUp',
    category: 'Vendas',
    coinReward: 50,
  },
  {
    id: 'team_started',
    title: 'Equipa em Formação',
    description: 'Adicionou o primeiro colaborador ou sócio à estrutura da empresa.',
    iconName: 'Briefcase',
    category: 'Equipa',
    coinReward: 25,
  },
  {
    id: 'goal_crusher',
    title: 'Meta Cumprida',
    description: 'Concluiu com sucesso um objetivo estratégico ou semanal.',
    iconName: 'Target',
    category: 'Estratégia',
    coinReward: 30,
  },
  {
    id: 'website_published',
    title: 'Presença Digital Pronta',
    description: 'Preparou identidade, preço e público para apresentar o negócio.',
    iconName: 'Globe',
    category: 'Digital',
    coinReward: 35,
  },
  {
    id: 'calendar_week_done',
    title: 'Semana 100% Concluída',
    description: 'Concluiu todas as tarefas planeadas no calendário semanal.',
    iconName: 'CheckCircle2',
    category: 'Organização',
    coinReward: 60,
  },
  {
    id: 'company_75',
    title: 'Empresa 75% Estruturada',
    description: 'Atingiu 75% ou mais de progresso global entre os 8 departamentos.',
    iconName: 'Award',
    category: 'Estratégia',
    coinReward: 75,
  },
  {
    id: 'company_100',
    title: 'Empresa Nível Mestre',
    description: 'Atingiu 90% ou mais de estruturação global da empresa.',
    iconName: 'Crown',
    category: 'Estratégia',
    coinReward: 100,
  },
  {
    id: 'backup_safe',
    title: 'Cópia de Segurança Segura',
    description: 'Exportou uma cópia de segurança oficial da empresa.',
    iconName: 'ShieldCheck',
    category: 'Segurança',
    coinReward: 25,
  },
];

export function computeRealFinancialSummary(profile: CompanyProfile): RealFinancialSummary {
  const transactions = profile.transactions || [];
  const sales = profile.sales || [];
  const team = profile.team || [];
  const campaigns = profile.campaigns || [];

  const totalRevenue = transactions
    .filter((t) => t.type === 'receita')
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'despesa')
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  const salesTotalRevenue = sales.reduce((sum, s) => sum + (Number(s.totalAmount) || 0), 0);
  const salesTotalProfit = sales.reduce((sum, s) => sum + (Number(s.profitAmount) || 0), 0);
  const monthlyPayroll = team.reduce((sum, m) => sum + (Number(m.monthlySalary) || 0), 0);
  const marketingBudgetTotal = campaigns.reduce((sum, c) => sum + (Number(c.budget) || 0), 0);

  const hasRealData =
    transactions.length > 0 ||
    sales.length > 0 ||
    monthlyPayroll > 0 ||
    marketingBudgetTotal > 0;

  return {
    hasRealData,
    totalRevenue,
    totalExpenses,
    netCashflow: totalRevenue - totalExpenses,
    salesCount: sales.length,
    salesTotalRevenue,
    salesTotalProfit,
    monthlyPayroll,
    marketingBudgetTotal,
  };
}

function calcDept(
  id: string,
  name: string,
  checks: { done: boolean; action: string }[],
  targetView: CalendarTargetView
): DepartmentProgress {
  const totalSteps = checks.length;
  const completedSteps = checks.filter((c) => c.done).length;
  const percent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
  const firstMissing = checks.find((c) => !c.done);
  return {
    id,
    name,
    percent,
    completedSteps,
    totalSteps,
    nextAction: firstMissing ? firstMissing.action : 'Departamento estruturado',
    targetView,
  };
}

export function computeCompanyProgress(profile: CompanyProfile): CompanyProgressReport {
  const products = profile.products || [];
  const clients = profile.clients || [];
  const transactions = profile.transactions || [];
  const campaigns = profile.campaigns || [];
  const socialAccounts = profile.socialAccounts || [];
  const goals = profile.goals || [];
  const tasks = profile.tasks || [];
  const sales = profile.sales || [];
  const calendar = profile.weeklyCalendar || [];

  const realFinancials = computeRealFinancialSummary(profile);

  // 1. Identidade da marca
  const deptMarca = calcDept(
    'marca',
    'Identidade da Marca',
    [
      { done: Boolean(profile.name.trim()), action: 'Definir o nome oficial da empresa' },
      { done: Boolean(profile.brand.slogan.trim()), action: 'Criar um slogan de marca' },
      {
        done: Boolean(profile.brand.uploadedLogoUrl || profile.checklist.identity),
        action: 'Escolher ícone ou carregar logótipo',
      },
      { done: Boolean(profile.brand.style), action: 'Selecionar estilo visual e cores' },
    ],
    'brand'
  );

  // 2. Gestão financeira
  const deptFinancas = calcDept(
    'financas',
    'Gestão Financeira',
    [
      {
        done: profile.financials.averagePrice > 0,
        action: 'Definir preço médio de venda',
      },
      {
        done: profile.financials.fixedCosts > 0 || profile.financials.unitCost > 0,
        action: 'Configurar estrutura de custos',
      },
      {
        done: transactions.length > 0,
        action: 'Registar primeiro movimento financeiro',
      },
      {
        done:
          (profile.budget?.monthlyBudget || 0) > 0 ||
          profile.financials.expectedClients > 0,
        action: 'Definir previsão de clientes ou orçamento',
      },
    ],
    'finances'
  );

  // 3. Produtos e stock
  const deptProdutos = calcDept(
    'produtos',
    'Produtos e Stock',
    [
      {
        done: Boolean(profile.productService.trim()),
        action: 'Descrever oferta principal da empresa',
      },
      { done: products.length >= 1, action: 'Adicionar o 1º produto ou serviço ao catálogo' },
      {
        done: products.some((p) => p.price > 0 && p.unitCost >= 0),
        action: 'Configurar preço e margem nos produtos',
      },
      {
        done: products.some((p) => p.type === 'Serviço' || p.stock > 0),
        action: 'Garantir stock inicial disponível',
      },
    ],
    'produtos'
  );

  // 4. Marketing
  const deptMarketing = calcDept(
    'marketing',
    'Marketing',
    [
      {
        done:
          profile.marketingChannels.length > 0 || socialAccounts.length > 0,
        action: 'Definir canais ou redes sociais',
      },
      { done: campaigns.length >= 1, action: 'Criar a 1ª campanha de marketing' },
      {
        done: Boolean(profile.brand.slogan.trim() && profile.targetAudience.trim()),
        action: 'Alinhar mensagem com público-alvo',
      },
    ],
    'marketing'
  );

  // 5. Clientes
  const deptClientes = calcDept(
    'clientes',
    'Clientes',
    [
      { done: Boolean(profile.targetAudience.trim()), action: 'Descrever cliente ideal' },
      { done: Boolean(profile.problemSolved.trim()), action: 'Definir problema que resolves' },
      { done: Boolean(profile.location.trim()), action: 'Definir localização / mercado' },
      { done: clients.length >= 1, action: 'Registar o 1º cliente na base' },
    ],
    'client'
  );

  // 6. Vendas
  const revenueTxs = transactions.filter((t) => t.type === 'receita');
  const deptVendas = calcDept(
    'vendas',
    'Vendas',
    [
      {
        done: sales.length >= 1 || revenueTxs.length >= 1,
        action: 'Registar a 1ª venda ou receita real',
      },
      {
        done:
          realFinancials.totalRevenue > 0 &&
          realFinancials.totalRevenue >= realFinancials.totalExpenses,
        action: 'Gerar receitas que cubram despesas',
      },
      {
        done: clients.some((c) => (c.totalSpent || 0) > 0) || sales.length >= 2,
        action: 'Associar receita a clientes registados',
      },
    ],
    'finances'
  );

  // 7. Organização
  const placedEssentialCount = ESSENTIAL_TASK_IDS.filter((id) =>
    calendar.some((b) => b.taskTypeId === id)
  ).length;
  const completedCalendarBlocks = calendar.filter((b) => Boolean(b.completed)).length;
  const deptOrganizacao = calcDept(
    'organizacao',
    'Organização',
    [
      {
        done: calendar.length > 0,
        action: 'Adicionar tarefas ao calendário semanal',
      },
      {
        done: placedEssentialCount === ESSENTIAL_TASK_IDS.length,
        action: 'Completar blocos essenciais na semana',
      },
      {
        done: completedCalendarBlocks >= 1,
        action: 'Concluir a 1ª tarefa do calendário',
      },
      {
        done: (profile.team?.length || 0) >= 1 || tasks.length >= 1,
        action: 'Organizar responsabilidades ou plano de tarefas',
      },
    ],
    'idea'
  );

  // 8. Planeamento estratégico
  const deptPlaneamento = calcDept(
    'planeamento',
    'Planeamento Estratégico',
    [
      {
        done: Boolean(profile.primaryObjective.trim()) || (profile.companyObjectives?.length || 0) > 0,
        action: 'Definir objetivo estratégico da empresa',
      },
      { done: goals.length >= 1, action: 'Criar o 1º objetivo mensurável' },
      {
        done: goals.some((g) => g.isCompleted) || tasks.some((t) => t.status === 'Concluída'),
        action: 'Concluir um marco ou objetivo',
      },
      {
        done: Boolean(profile.name.trim() && profile.financials.averagePrice > 0 && profile.targetAudience.trim()),
        action: 'Ter plano de negócio pronto a exportar',
      },
    ],
    'plan'
  );

  const departments = [
    deptMarca,
    deptFinancas,
    deptProdutos,
    deptMarketing,
    deptClientes,
    deptVendas,
    deptOrganizacao,
    deptPlaneamento,
  ];

  const overallProgress = Math.round(
    departments.reduce((sum, d) => sum + d.percent, 0) / departments.length
  );

  let businessStatus: BusinessHealthStatusLabel = 'Em Configuração';
  if (overallProgress >= 80 && realFinancials.salesCount > 0) {
    businessStatus = 'Em Operação';
  } else if (overallProgress >= 65) {
    businessStatus = 'Pronta a Lançar';
  } else if (overallProgress >= 25) {
    businessStatus = 'Em Estruturação';
  }

  // Weekly calendar stats
  const todayIndex = getTodayDayIndex();
  const sortByDayAndTime = (a: ScheduledCalendarBlock, b: ScheduledCalendarBlock) => {
    if (a.dayIndex !== b.dayIndex) return a.dayIndex - b.dayIndex;
    return a.timeSlot.localeCompare(b.timeSlot);
  };

  const todayPending = calendar
    .filter((b) => b.dayIndex === todayIndex && !b.completed)
    .sort((a, b) => a.timeSlot.localeCompare(b.timeSlot));

  const upcomingPending = calendar
    .filter((b) => !b.completed && b.dayIndex !== todayIndex)
    .sort(sortByDayAndTime);

  const weeklyPercent =
    calendar.length > 0 ? Math.round((completedCalendarBlocks / calendar.length) * 100) : 0;

  // Alerts reais
  const alerts: BusinessAlert[] = [];

  if (!profile.name.trim()) {
    alerts.push({
      id: 'alert-no-name',
      severity: 'warning',
      title: 'Empresa sem nome definido',
      description: 'Define o nome e setor da empresa para personalizar documentos e apresentações.',
      targetView: 'idea',
    });
  }

  const lowStockItems = products.filter(
    (p) => p.type === 'Produto' && p.stock <= (p.minStockAlert ?? 10)
  );
  if (lowStockItems.length > 0) {
    alerts.push({
      id: 'alert-low-stock',
      severity: 'critical',
      title: `${lowStockItems.length} ${lowStockItems.length === 1 ? 'produto com stock baixo' : 'produtos com stock baixo'}`,
      description: lowStockItems
        .slice(0, 2)
        .map((p) => `${p.name} (${p.stock} un.)`)
        .join(', '),
      targetView: 'produtos',
    });
  }

  if (realFinancials.hasRealData && realFinancials.netCashflow < 0) {
    alerts.push({
      id: 'alert-negative-cashflow',
      severity: 'critical',
      title: 'Despesas acima das receitas registadas',
      description: `Saldo real atual de ${realFinancials.netCashflow.toLocaleString('pt-PT')}€. Revê custos ou regista novas vendas.`,
      targetView: 'finances',
    });
  }

  if (todayPending.length > 0) {
    alerts.push({
      id: 'alert-today-tasks',
      severity: 'info',
      title: `${todayPending.length} ${todayPending.length === 1 ? 'tarefa pendente hoje' : 'tarefas pendentes hoje'}`,
      description: 'Marca como concluída no calendário à medida que executas.',
    });
  }

  // "O que precisas de fazer agora?"
  const nowActions: PriorityActionItem[] = [];

  if (todayPending.length > 0) {
    todayPending.slice(0, 2).forEach((blk) => {
      const def = getTaskBlockDefinition(blk.taskTypeId);
      const title =
        blk.taskTypeId === 'custom'
          ? blk.customTitle || 'Tarefa personalizada'
          : def?.title || 'Tarefa agendada';
      nowActions.push({
        id: `now-cal-${blk.instanceId}`,
        title: `${blk.timeSlot} — ${title}`,
        reason: 'Agendado para hoje e ainda por concluir.',
        urgency: 'alta',
        targetView: def?.targetView,
        calendarInstanceId: blk.instanceId,
      });
    });
  }

  if (!profile.name.trim()) {
    nowActions.push({
      id: 'now-identity',
      title: 'Definir Identidade da Empresa',
      reason: 'Nome, setor e oferta base são o ponto de partida.',
      urgency: 'alta',
      targetView: 'idea',
    });
  }

  if (products.length === 0) {
    nowActions.push({
      id: 'now-product',
      title: 'Adicionar primeiro produto ou serviço',
      reason: 'Alimenta os cálculos financeiros e o registo de vendas.',
      urgency: 'media',
      targetView: 'produtos',
    });
  }

  if (lowStockItems.length > 0) {
    nowActions.push({
      id: 'now-restock',
      title: `Repor stock de ${lowStockItems[0].name}`,
      reason: `Apenas ${lowStockItems[0].stock} unidades disponíveis.`,
      urgency: 'alta',
      targetView: 'produtos',
    });
  }

  if (sales.length === 0 && transactions.filter((t) => t.type === 'receita').length === 0) {
    nowActions.push({
      id: 'now-first-sale',
      title: 'Registar primeira venda ou receita',
      reason: 'Começa a acompanhar a faturação e o lucro real.',
      urgency: 'media',
      targetView: 'finances',
    });
  }

  if (goals.length === 0) {
    nowActions.push({
      id: 'now-goal',
      title: 'Criar o primeiro objetivo semanal',
      reason: 'Define uma meta clara para medir evolução.',
      urgency: 'normal',
      targetView: undefined,
    });
  }

  return {
    overallProgress,
    businessStatus,
    departments,
    weeklyCalendarStats: {
      total: calendar.length,
      completed: completedCalendarBlocks,
      percent: weeklyPercent,
      todayPending,
      upcomingPending,
    },
    realFinancials,
    nowActions: nowActions.slice(0, 4),
    alerts: alerts.slice(0, 4),
  };
}

export function evaluateAchievements(
  profile: CompanyProfile,
  report: CompanyProgressReport
): {
  unlockedMap: Partial<Record<AchievementId, string>>;
  newlyUnlocked: AchievementDefinition[];
} {
  const existing = { ...(profile.unlockedAchievements || {}) };
  const newlyUnlocked: AchievementDefinition[] = [];
  const now = new Date().toISOString();

  const calendar = profile.weeklyCalendar || [];
  const placedAllEssentials = ESSENTIAL_TASK_IDS.every((id) =>
    calendar.some((b) => b.taskTypeId === id)
  );

  const conditions: Record<AchievementId, boolean> = {
    first_identity: Boolean(profile.name.trim() && profile.productService.trim()),
    calendar_built: Boolean(profile.isCalendarCompleted && placedAllEssentials),
    first_calendar_task: calendar.some((b) => Boolean(b.completed)),
    brand_created: Boolean(
      profile.brand.slogan.trim() || profile.brand.uploadedLogoUrl || profile.checklist.identity
    ),
    first_product: (profile.products?.length || 0) >= 1,
    first_client: (profile.clients?.length || 0) >= 1,
    marketing_plan:
      (profile.campaigns?.length || 0) >= 1 ||
      (profile.socialAccounts?.length || 0) >= 1 ||
      profile.marketingChannels.length >= 1,
    first_sale:
      (profile.sales?.length || 0) >= 1 ||
      (profile.transactions || []).some((t) => t.type === 'receita'),
    five_sales_pro: (profile.sales?.length || 0) >= 5,
    team_started: (profile.team?.length || 0) >= 1,
    goal_crusher: (profile.goals || []).some((g) => Boolean(g.isCompleted)),
    website_published: Boolean(
      profile.notes?.some((n) => n.category === 'Website') ||
        (profile.checklist.identity &&
          profile.checklist.finances &&
          Boolean(profile.name.trim()) &&
          Boolean(profile.targetAudience.trim()) &&
          profile.financials.averagePrice > 0)
    ),
    calendar_week_done:
      calendar.length >= 3 && calendar.every((b) => Boolean(b.completed)),
    company_75: report.overallProgress >= 75,
    company_100: report.overallProgress >= 90,
    backup_safe: Boolean(existing.backup_safe),
  };

  ACHIEVEMENT_DEFINITIONS.forEach((def) => {
    if (conditions[def.id] && !existing[def.id]) {
      existing[def.id] = now;
      newlyUnlocked.push(def);
    }
  });

  return { unlockedMap: existing, newlyUnlocked };
}
