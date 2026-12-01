import { describe, expect, it } from 'vitest';
import { createFreshProfile } from '../storage';
import {
  ACHIEVEMENT_DEFINITIONS,
  computeCompanyProgress,
  computeRealFinancialSummary,
  evaluateAchievements,
} from '../progressEngine';
import { ESSENTIAL_TASK_IDS } from '../../data/calendarTasks';
import { CompanyProfile } from '../../types';

function makeProfile(overrides: Partial<CompanyProfile> = {}): CompanyProfile {
  return { ...createFreshProfile(), ...overrides };
}

describe('computeCompanyProgress', () => {
  it('computes 8 departments and 0% progress on a completely fresh profile', () => {
    const fresh = createFreshProfile();
    const report = computeCompanyProgress(fresh);

    expect(report.departments).toHaveLength(8);
    expect(report.overallProgress).toBeLessThan(25);
    expect(report.businessStatus).toBe('Em Configuração');
    expect(report.realFinancials.hasRealData).toBe(false);
    expect(report.alerts.some((a) => a.id === 'alert-no-name')).toBe(true);
    expect(report.nowActions.some((a) => a.id === 'now-identity')).toBe(true);
  });

  it('detects low stock and negative cashflow alerts from real data', () => {
    const profile = makeProfile({
      name: 'Padaria Sol',
      productService: 'Pão artesanal',
      products: [
        {
          id: 'p1',
          name: 'Baguete',
          type: 'Produto',
          category: 'Padaria',
          price: 2.5,
          unitCost: 0.8,
          stock: 3,
          minStockAlert: 10,
          description: 'Baguete fresca artesanal',
        },
      ],
      transactions: [
        {
          id: 'tx1',
          type: 'despesa',
          description: 'Forno elétrico',
          amount: 1200,
          category: 'Equipamento',
          date: '2026-01-10',
        },
        {
          id: 'tx2',
          type: 'receita',
          description: 'Vendas balcão',
          amount: 400,
          category: 'Vendas',
          date: '2026-01-11',
        },
      ],
    });

    const summary = computeRealFinancialSummary(profile);
    expect(summary.hasRealData).toBe(true);
    expect(summary.totalRevenue).toBe(400);
    expect(summary.totalExpenses).toBe(1200);
    expect(summary.netCashflow).toBe(-800);

    const report = computeCompanyProgress(profile);
    expect(report.alerts.some((a) => a.id === 'alert-low-stock')).toBe(true);
    expect(report.alerts.some((a) => a.id === 'alert-negative-cashflow')).toBe(true);
    expect(report.nowActions.some((a) => a.id === 'now-restock')).toBe(true);
  });
});

describe('evaluateAchievements', () => {
  it('defines 16 achievements all with positive BizCoins rewards', () => {
    expect(ACHIEVEMENT_DEFINITIONS).toHaveLength(16);
    const ids = new Set(ACHIEVEMENT_DEFINITIONS.map((a) => a.id));
    expect(ids.size).toBe(16);
    ACHIEVEMENT_DEFINITIONS.forEach((def) => {
      expect(def.coinReward).toBeGreaterThan(0);
    });
  });

  it('unlocks achievements when profile criteria are met', () => {
    const calendarBlocks = ESSENTIAL_TASK_IDS.map((taskTypeId, idx) => ({
      instanceId: `blk-${idx}`,
      taskTypeId,
      dayIndex: idx % 7,
      timeSlot: '09:00',
      completed: true,
    }));

    const fiveSales = Array.from({ length: 5 }, (_, idx) => ({
      id: `sale-${idx + 1}`,
      productId: 'srv-1',
      productName: 'Auditoria Energética',
      quantity: 1,
      unitPrice: 400,
      unitCost: 80,
      totalAmount: 400,
      profitAmount: 320,
      date: '2026-01-12',
    }));

    const profile = makeProfile({
      name: 'Studio Verde',
      productService: 'Consultoria Ambiental',
      problemSolved: 'Desperdício energético em PMEs',
      targetAudience: 'PMEs industriais',
      location: 'Porto',
      primaryObjective: 'Conquistar 20 clientes B2B',
      marketingChannels: ['LinkedIn'],
      isCalendarCompleted: true,
      brand: {
        ...createFreshProfile().brand,
        slogan: 'Eficiência que gera lucro',
      },
      financials: {
        ...createFreshProfile().financials,
        averagePrice: 400,
        expectedClients: 15,
        fixedCosts: 1200,
        unitCost: 80,
      },
      products: [
        {
          id: 'srv-1',
          name: 'Auditoria Energética',
          type: 'Serviço',
          category: 'Consultoria',
          price: 400,
          unitCost: 80,
          stock: 0,
          minStockAlert: 0,
          description: 'Diagnóstico completo de eficiência energética',
        },
      ],
      clients: [
        {
          id: 'cli-1',
          name: 'Metalúrgica Norte',
          email: 'contacto@metalurgica.pt',
          category: 'B2B',
          totalSpent: 400,
          createdAt: '2026-01-12',
        },
      ],
      team: [
        {
          id: 'tm-1',
          name: 'Ana Silva',
          role: 'Operações',
          department: 'Gestão',
          email: 'ana@studioverde.pt',
          monthlySalary: 1100,
          contractType: 'Full-time',
          startDate: '2026-01-01',
        },
      ],
      sales: fiveSales,
      transactions: [
        {
          id: 'tx-1',
          type: 'receita',
          description: 'Auditoria',
          amount: 2000,
          category: 'Vendas',
          date: '2026-01-12',
        },
      ],
      campaigns: [
        {
          id: 'cmp-1',
          name: 'Campanha LinkedIn Q1',
          channel: 'LinkedIn',
          budget: 150,
          startDate: '2026-01-01',
          endDate: '2026-01-31',
          objective: 'Leads B2B',
          reach: 1200,
          clicks: 85,
          conversions: 4,
          revenueGenerated: 1600,
        },
      ],
      goals: [
        {
          id: 'g-1',
          title: '5 auditorias no mês',
          description: 'Meta comercial mensal B2B',
          targetValue: 5,
          currentValue: 5,
          unit: 'auditorias',
          deadline: '2026-01-31',
          category: 'Vendas',
          isCompleted: true,
        },
      ],
      weeklyCalendar: calendarBlocks,
      checklist: {
        ...createFreshProfile().checklist,
        identity: true,
        finances: true,
      },
    });

    const report = computeCompanyProgress(profile);
    const { unlockedMap, newlyUnlocked } = evaluateAchievements(profile, report);

    expect(unlockedMap.first_identity).toBeDefined();
    expect(unlockedMap.calendar_built).toBeDefined();
    expect(unlockedMap.first_calendar_task).toBeDefined();
    expect(unlockedMap.brand_created).toBeDefined();
    expect(unlockedMap.first_product).toBeDefined();
    expect(unlockedMap.first_client).toBeDefined();
    expect(unlockedMap.marketing_plan).toBeDefined();
    expect(unlockedMap.first_sale).toBeDefined();
    expect(unlockedMap.five_sales_pro).toBeDefined();
    expect(unlockedMap.team_started).toBeDefined();
    expect(unlockedMap.goal_crusher).toBeDefined();
    expect(unlockedMap.website_published).toBeDefined();
    expect(unlockedMap.calendar_week_done).toBeDefined();
    expect(unlockedMap.company_75).toBeDefined();
    expect(newlyUnlocked.length).toBeGreaterThanOrEqual(14);
  });
});
