import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Users,
  Megaphone,
  BarChart3,
  ChevronDown,
} from 'lucide-react';
import {
  CalendarTargetView,
  CompanyProfile,
  FinancialData,
  FinancialTransaction,
  MonthlyForecast,
} from '../types';
import {
  calculateProfitPositivity,
  computeFinancialMetrics,
} from '../utils/financialHealth';
import { computeRealFinancialSummary } from '../utils/progressEngine';
import { SCALE_PRESETS } from '../data/companyOptions';
import { ConfirmDialog } from './ConfirmDialog';
import { MicroWinStrip } from './MicroWinStrip';
import { QuickSaleAndCashflowGrid } from './finance/QuickSaleAndCashflowGrid';
import { PriceProfitSimulatorCard } from './finance/PriceProfitSimulatorCard';
import { FinancialChartsSection } from './finance/FinancialChartsSection';
import { ProfitHealthAuditCard } from './finance/ProfitHealthAuditCard';

interface FinancialCalculatorProps {
  profile: CompanyProfile;
  onUpdateFinancials: (data: Partial<FinancialData>) => void;
  onRecordSale?: (saleData: {
    productId: string;
    quantity: number;
    clientId?: string;
    notes?: string;
  }) => { ok: boolean; error?: string };
  onAddTransaction?: (tx: Omit<FinancialTransaction, 'id'>) => void;
  onDeleteTransaction?: (txId: string) => void;
  onNavigateTool?: (targetView: CalendarTargetView) => void;
}

export const FinancialCalculator: React.FC<FinancialCalculatorProps> = ({
  profile,
  onUpdateFinancials,
  onRecordSale,
  onAddTransaction,
  onDeleteTransaction,
  onNavigateTool,
}) => {
  const { financials } = profile;
  const products = profile.products || [];
  const clients = profile.clients || [];
  const transactions = profile.transactions || [];
  const sales = profile.sales || [];

  const realSummary = useMemo(() => computeRealFinancialSummary(profile), [profile]);

  const [price, setPrice] = useState<number>(financials.averagePrice ?? 0);
  const [clientsCount, setClientsCount] = useState<number>(financials.expectedClients ?? 0);
  const [unitCost, setUnitCost] = useState<number>(financials.unitCost ?? 0);
  const [fixedCosts, setFixedCosts] = useState<number>(financials.fixedCosts ?? 0);
  const [initialInvestment, setInitialInvestment] = useState<number>(
    financials.initialInvestment ?? 0
  );
  const [forecasts, setForecasts] = useState<MonthlyForecast[]>(
    financials.forecasts && financials.forecasts.length > 0
      ? financials.forecasts
      : [
          { month: 'Janeiro', clients: 0 },
          { month: 'Fevereiro', clients: 0 },
          { month: 'Março', clients: 0 },
          { month: 'Abril', clients: 0 },
          { month: 'Maio', clients: 0 },
          { month: 'Junho', clients: 0 },
        ]
  );

  // Modo Avançado: Gráficos & Projeção 6M (recolhido por omissão)
  const [showAdvancedCharts, setShowAdvancedCharts] = useState(false);

  // Registar Venda Real
  const [saleProductId, setSaleProductId] = useState<string>(products[0]?.id || '');
  const [saleQuantity, setSaleQuantity] = useState<number>(1);
  const [saleClientId, setSaleClientId] = useState<string>('');
  const [saleFeedback, setSaleFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Registar Transação Manual rápida
  const [showTxForm, setShowTxForm] = useState(false);
  const [txType, setTxType] = useState<'receita' | 'despesa'>('despesa');
  const [txDescription, setTxDescription] = useState('');
  const [txAmount, setTxAmount] = useState<number>(0);
  const [txCategory, setTxCategory] = useState('Operações');
  const [confirmDeleteTxId, setConfirmDeleteTxId] = useState<string | null>(null);

  const selectedProduct = products.find((p) => p.id === saleProductId) || products[0];

  const metrics = useMemo(
    () =>
      computeFinancialMetrics({
        averagePrice: price,
        expectedClients: clientsCount,
        unitCost,
        fixedCosts,
        initialInvestment,
      }),
    [price, clientsCount, unitCost, fixedCosts, initialInvestment]
  );

  const {
    revenue,
    variableCosts,
    totalCosts,
    estimatedProfit,
    unitContribution,
    breakEvenClients,
  } = metrics;
  const profitMargin = metrics.profitMarginPercent.toFixed(1);
  const paybackMonths =
    metrics.paybackMonths !== null ? metrics.paybackMonths.toFixed(1) : '—';

  const health = useMemo(
    () =>
      calculateProfitPositivity(
        revenue,
        totalCosts,
        fixedCosts,
        unitContribution,
        clientsCount,
        initialInvestment
      ),
    [revenue, totalCosts, fixedCosts, unitContribution, clientsCount, initialInvestment]
  );

  const notifyChanges = (
    newPrice = price,
    newClients = clientsCount,
    newUnitCost = unitCost,
    newFixed = fixedCosts,
    newForecasts = forecasts,
    newInitial = initialInvestment
  ) => {
    onUpdateFinancials({
      averagePrice: newPrice,
      expectedClients: newClients,
      unitCost: newUnitCost,
      fixedCosts: newFixed,
      initialInvestment: newInitial,
      forecasts: newForecasts,
    });
  };

  const handlePriceChange = (val: number) => {
    const p = Math.max(0, val);
    setPrice(p);
    notifyChanges(p, clientsCount, unitCost, fixedCosts, forecasts);
  };

  const handleClientsChange = (val: number) => {
    const c = Math.max(0, val);
    setClientsCount(c);
    notifyChanges(price, c, unitCost, fixedCosts, forecasts);
  };

  const handleUnitCostChange = (val: number) => {
    const uc = Math.max(0, val);
    setUnitCost(uc);
    notifyChanges(price, clientsCount, uc, fixedCosts, forecasts);
  };

  const handleFixedCostsChange = (val: number) => {
    const fc = Math.max(0, val);
    setFixedCosts(fc);
    notifyChanges(price, clientsCount, unitCost, fc, forecasts);
  };

  const handleForecastChange = (index: number, newClients: number) => {
    const updated = forecasts.map((f, i) =>
      i === index ? { ...f, clients: Math.max(0, newClients) } : f
    );
    setForecasts(updated);
    notifyChanges(price, clientsCount, unitCost, fixedCosts, updated);
  };

  const handleImportCatalogAverage = () => {
    if (products.length === 0) return;
    const avgPrice =
      Math.round(
        (products.reduce((s, p) => s + (Number(p.price) || 0), 0) / products.length) * 100
      ) / 100;
    const avgCost =
      Math.round(
        (products.reduce((s, p) => s + (Number(p.unitCost) || 0), 0) / products.length) * 100
      ) / 100;
    setPrice(avgPrice);
    setUnitCost(avgCost);
    notifyChanges(avgPrice, clientsCount, avgCost, fixedCosts, forecasts);
  };

  const handleImportSingleProduct = (productId: string) => {
    const found = products.find((p) => p.id === productId);
    if (!found) return;
    setPrice(found.price);
    setUnitCost(found.unitCost);
    notifyChanges(found.price, clientsCount, found.unitCost, fixedCosts, forecasts);
  };

  const handleSyncPayrollToFixed = () => {
    if (realSummary.monthlyPayroll <= 0) return;
    const nextFixed = Math.max(fixedCosts, realSummary.monthlyPayroll);
    setFixedCosts(nextFixed);
    notifyChanges(price, clientsCount, unitCost, nextFixed, forecasts);
  };

  const handleApplyScalePreset = (preset: (typeof SCALE_PRESETS)[number]) => {
    const estimatedUnitCost = Math.round(preset.averagePrice * 0.28 * 10) / 10;
    const nextForecasts = forecasts.map((f, idx) => ({
      ...f,
      clients: Math.round(preset.expectedClients * (0.7 + idx * 0.12)),
    }));
    setPrice(preset.averagePrice);
    setClientsCount(preset.expectedClients);
    setUnitCost(estimatedUnitCost);
    setFixedCosts(preset.fixedCosts);
    setInitialInvestment(preset.initialInvestment);
    setForecasts(nextForecasts);
    onUpdateFinancials({
      averagePrice: preset.averagePrice,
      expectedClients: preset.expectedClients,
      unitCost: estimatedUnitCost,
      fixedCosts: preset.fixedCosts,
      initialInvestment: preset.initialInvestment,
      monthlySalesTarget: preset.monthlySalesTarget,
      forecasts: nextForecasts,
    });
  };

  const handleSubmitRealSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) {
      setSaleFeedback({ type: 'err', text: 'Adiciona primeiro um produto ou serviço em Gerir Stock.' });
      return;
    }
    if (saleQuantity <= 0) {
      setSaleFeedback({ type: 'err', text: 'Indica uma quantidade válida.' });
      return;
    }
    if (onRecordSale) {
      const res = onRecordSale({
        productId: selectedProduct.id,
        quantity: saleQuantity,
        clientId: saleClientId || undefined,
      });
      if (res.ok) {
        const total = (selectedProduct.price * saleQuantity).toLocaleString('pt-PT', {
          minimumFractionDigits: 2,
        });
        setSaleFeedback({
          type: 'ok',
          text: `Venda registada: ${saleQuantity}× ${selectedProduct.name} (€${total}). Stock e finanças atualizados.`,
        });
        setSaleQuantity(1);
        setTimeout(() => setSaleFeedback(null), 4000);
      } else {
        setSaleFeedback({ type: 'err', text: res.error || 'Não foi possível registar a venda.' });
      }
    }
  };

  const handleSubmitTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txDescription.trim() || txAmount <= 0 || !onAddTransaction) return;
    onAddTransaction({
      type: txType,
      description: txDescription.trim(),
      amount: Number(txAmount),
      category: txCategory.trim() || 'Geral',
      date: new Date().toISOString().split('T')[0],
    });
    setTxDescription('');
    setTxAmount(0);
    setShowTxForm(false);
  };

  const chart1Data = useMemo(
    () => [
      { name: 'Receita', valor: revenue, fill: '#10b981' },
      { name: 'Custos', valor: totalCosts, fill: '#f43f5e' },
      { name: 'Lucro', valor: Math.max(0, estimatedProfit), fill: '#047857' },
    ],
    [revenue, totalCosts, estimatedProfit]
  );

  const chart2Data = useMemo(
    () => [
      { name: 'Custos Variáveis', value: variableCosts, color: '#f59e0b' },
      { name: 'Custos Fixos', value: fixedCosts, color: '#10b981' },
    ],
    [variableCosts, fixedCosts]
  );

  const chart3Data = useMemo(
    () =>
      forecasts.map((f) => {
        const mRev = f.clients * price;
        const mVar = f.clients * unitCost;
        const mProfit = mRev - mVar - fixedCosts;
        return {
          mes: f.month,
          clientes: f.clients,
          receita: mRev,
          lucro: mProfit,
        };
      }),
    [forecasts, price, unitCost, fixedCosts]
  );

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 space-y-5 overflow-x-hidden">
      <MicroWinStrip
        profile={profile}
        currentView="finances"
        onNavigate={(v) => onNavigateTool?.(v as CalendarTargetView)}
      />

      {/* Cabeçalho limpo da ferramenta */}
      <div className="bg-white dark:bg-[#111113] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/30 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981] block">
              Controlo Financeiro
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
              Gerir Dinheiro
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
              Vendas reais, caixa, preços e simulação de lucro.
            </p>
          </div>
        </div>

        {/* Resumo interligado Equipa & Marketing */}
        <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
          <div className="px-3 py-2 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
            <span className="text-zinc-500 dark:text-zinc-400">Equipa:</span>
            <strong className="text-zinc-900 dark:text-zinc-100">
              €{realSummary.monthlyPayroll.toLocaleString('pt-PT')}/mês
            </strong>
          </div>
          <div className="px-3 py-2 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
            <Megaphone className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-zinc-500 dark:text-zinc-400">Campanhas:</span>
            <strong className="text-zinc-900 dark:text-zinc-100">
              €{realSummary.marketingBudgetTotal.toLocaleString('pt-PT')}
            </strong>
          </div>
        </div>
      </div>

      {/* Simulador de Preços & Lucro em Destaque */}
      <PriceProfitSimulatorCard
        price={price}
        clientsCount={clientsCount}
        unitCost={unitCost}
        fixedCosts={fixedCosts}
        revenue={revenue}
        variableCosts={variableCosts}
        estimatedProfit={estimatedProfit}
        breakEvenClients={breakEvenClients}
        profitMargin={profitMargin}
        unitContribution={unitContribution}
        paybackMonths={paybackMonths}
        products={products}
        monthlyPayroll={realSummary.monthlyPayroll}
        onPriceChange={handlePriceChange}
        onClientsChange={handleClientsChange}
        onUnitCostChange={handleUnitCostChange}
        onFixedCostsChange={handleFixedCostsChange}
        onImportCatalogAverage={handleImportCatalogAverage}
        onImportSingleProduct={handleImportSingleProduct}
        onSyncPayrollToFixed={handleSyncPayrollToFixed}
        onApplyScalePreset={handleApplyScalePreset}
      />

      {/* Caixa Real & Registar Venda */}
      <QuickSaleAndCashflowGrid
        products={products}
        clients={clients}
        transactions={transactions}
        salesCount={sales.length}
        selectedProduct={selectedProduct}
        saleProductId={saleProductId}
        setSaleProductId={setSaleProductId}
        saleQuantity={saleQuantity}
        setSaleQuantity={setSaleQuantity}
        saleClientId={saleClientId}
        setSaleClientId={setSaleClientId}
        saleFeedback={saleFeedback}
        onSubmitRealSale={handleSubmitRealSale}
        realSummary={realSummary}
        showTxForm={showTxForm}
        setShowTxForm={setShowTxForm}
        txType={txType}
        setTxType={setTxType}
        txDescription={txDescription}
        setTxDescription={setTxDescription}
        txCategory={txCategory}
        setTxCategory={setTxCategory}
        txAmount={txAmount}
        setTxAmount={setTxAmount}
        onSubmitTx={handleSubmitTx}
        onAddTransaction={Boolean(onAddTransaction)}
        onDeleteTransaction={Boolean(onDeleteTransaction)}
        onRequestDeleteTx={(id) => setConfirmDeleteTxId(id)}
      />

      {/* Índice de Positividade do Lucro */}
      <ProfitHealthAuditCard
        health={health}
        initialInvestment={initialInvestment}
      />

      {/* Modo Avançado: Gráficos & Projeção 6M */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setShowAdvancedCharts((prev) => !prev)}
          className="w-full px-5 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] hover:border-[#047857] dark:hover:border-[#10B981] flex items-center justify-between text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-100 cursor-pointer transition-colors duration-150"
        >
          <span className="inline-flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
            <span>Modo Avançado: Gráficos &amp; Projeção 6M</span>
          </span>
          <ChevronDown
            className={`w-4 h-4 text-zinc-400 transition-transform duration-150 ${
              showAdvancedCharts ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showAdvancedCharts && (
          <FinancialChartsSection
            chart1Data={chart1Data}
            chart2Data={chart2Data}
            chart3Data={chart3Data}
            forecasts={forecasts}
            price={price}
            revenue={revenue}
            totalCosts={totalCosts}
            estimatedProfit={estimatedProfit}
            variableCosts={variableCosts}
            fixedCosts={fixedCosts}
            onForecastChange={handleForecastChange}
          />
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(confirmDeleteTxId)}
        title="Remover movimento financeiro?"
        message="Esta ação remove o registo do fluxo de caixa da empresa."
        confirmLabel="Remover"
        tone="danger"
        onCancel={() => setConfirmDeleteTxId(null)}
        onConfirm={() => {
          if (confirmDeleteTxId && onDeleteTransaction) {
            onDeleteTransaction(confirmDeleteTxId);
          }
          setConfirmDeleteTxId(null);
        }}
      />
    </div>
  );
};
