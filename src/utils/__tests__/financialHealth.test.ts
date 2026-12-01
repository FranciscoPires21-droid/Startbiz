import { describe, expect, it } from 'vitest';
import {
  calculateProfitPositivity,
  computeFinancialMetrics,
  sanitizeNonNegativeNumber,
} from '../financialHealth';

describe('sanitizeNonNegativeNumber', () => {
  it('returns fallback for NaN, Infinity, negative numbers, and non-numeric inputs', () => {
    expect(sanitizeNonNegativeNumber(Number.NaN, 10)).toBe(10);
    expect(sanitizeNonNegativeNumber(Number.POSITIVE_INFINITY, 5)).toBe(5);
    expect(sanitizeNonNegativeNumber(-42, 0)).toBe(0);
    expect(sanitizeNonNegativeNumber('abc', 7)).toBe(7);
  });

  it('accepts zero and positive finite numbers', () => {
    expect(sanitizeNonNegativeNumber(0)).toBe(0);
    expect(sanitizeNonNegativeNumber(125.5)).toBe(125.5);
    expect(sanitizeNonNegativeNumber('99.25')).toBe(99.25);
  });
});

describe('computeFinancialMetrics', () => {
  it('computes revenue, costs, profit, break-even, margin, and payback accurately', () => {
    const m = computeFinancialMetrics({
      averagePrice: 50,
      expectedClients: 100,
      unitCost: 15,
      fixedCosts: 1400,
      initialInvestment: 4200,
    });

    expect(m.revenue).toBe(5000);
    expect(m.variableCosts).toBe(1500);
    expect(m.totalCosts).toBe(2900);
    expect(m.estimatedProfit).toBe(2100);
    expect(m.unitContribution).toBe(35);
    expect(m.breakEvenClients).toBe(40);
    expect(m.profitMarginPercent).toBeCloseTo(42, 4);
    expect(m.paybackMonths).toBeCloseTo(2, 4);
  });

  it('sanitizes NaN and negative inputs safely without producing NaN', () => {
    const m = computeFinancialMetrics({
      averagePrice: Number.NaN,
      expectedClients: -12.8,
      unitCost: Number.POSITIVE_INFINITY,
      fixedCosts: -500,
      initialInvestment: Number.NaN,
    });

    expect(m.revenue).toBe(0);
    expect(m.totalCosts).toBe(0);
    expect(m.estimatedProfit).toBe(0);
    expect(m.breakEvenClients).toBe(0);
    expect(m.paybackMonths).toBeNull();
  });
});

describe('calculateProfitPositivity', () => {
  it('returns score 0 and Inativo when revenue or clients is zero', () => {
    const res = calculateProfitPositivity(0, 500, 500, 20, 0, 1000);
    expect(res.score).toBe(0);
    expect(res.status).toBe('critical');
    expect(res.strictAudit.severityLabel).toBe('Inativo');
  });

  it('caps operational loss between 0 and 14 with 0/4 tests passing', () => {
    const res = calculateProfitPositivity(1000, 1500, 1000, 15, 40, 2000);
    expect(res.score).toBeGreaterThanOrEqual(0);
    expect(res.score).toBeLessThanOrEqual(14);
    expect(res.status).toBe('critical');
    expect(res.strictAudit.marginPass).toBe(false);
    expect(res.strictAudit.cushionPass).toBe(false);
    expect(res.strictAudit.paybackPass).toBe(false);
    expect(res.strictAudit.fixedCostPass).toBe(false);
  });

  it('caps thin-margin businesses (< 10%) at 44% even with positive profit', () => {
    // 100 clients * 50 = 5000 revenue; unit cost 35 (var=3500) + fixed 1100 = 4600 costs => 400 profit (8% margin)
    const res = calculateProfitPositivity(5000, 4600, 1100, 15, 100, 1000);
    expect(res.score).toBeLessThanOrEqual(44);
    expect(res.factors.penaltyReason).toBeDefined();
  });

  it('awards >= 80 (excellent) when all elite criteria pass cleanly', () => {
    // 120 clients * 60 = 7200 revenue; unit cost 12 => contrib 48; fixed 960 => breakEven 20 (+500% cushion)
    // totalCosts = 960 + 1440 = 2400 => profit = 4800 (66.7% margin); payback = 2 months
    const res = calculateProfitPositivity(7200, 2400, 960, 48, 120, 9600);
    expect(res.score).toBeGreaterThanOrEqual(80);
    expect(res.status).toBe('excellent');
    expect(res.strictAudit.severityLabel).toBe('4/4 Testes de Rigor Aprovados');
  });

  it('does not crash or return NaN when passed NaN or Infinity parameters', () => {
    const res = calculateProfitPositivity(
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NaN,
      Number.NaN,
      Number.NaN,
      Number.NaN
    );
    expect(Number.isFinite(res.score)).toBe(true);
    expect(res.score).toBe(0);
  });
});
