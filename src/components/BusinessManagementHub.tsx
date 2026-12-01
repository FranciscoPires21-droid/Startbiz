import React, { useState } from 'react';
import {
  Building2,
  Users,
  Package,
  DollarSign,
  Megaphone,
  UserCheck,
  Target,
  ClipboardList,
  Palette,
} from 'lucide-react';
import { BrandLogoRenderer } from './BrandLogoRenderer';
import { ConfirmDialog } from './ConfirmDialog';
import { MicroWinStrip } from './MicroWinStrip';
import { ManagementModals } from './management/ManagementModals';
import { ManagementEmpresaTab } from './management/ManagementEmpresaTab';
import { ManagementClientsTab } from './management/ManagementClientsTab';
import { ManagementProductsTab } from './management/ManagementProductsTab';
import { ManagementFinanceTab } from './management/ManagementFinanceTab';
import { ManagementMarketingTab } from './management/ManagementMarketingTab';
import { ManagementTeamTab } from './management/ManagementTeamTab';
import { ManagementGoalsTab } from './management/ManagementGoalsTab';
import { ManagementPlanTab } from './management/ManagementPlanTab';
import {
  CalendarTargetView,
  CompanyProfile,
  ClientItem,
  ClientCategory,
  ProductItem,
  FinancialTransaction,
  MarketingCampaign,
  TeamMember,
  BusinessGoal,
  PlanTask,
} from '../types';

interface BusinessManagementHubProps {
  profile: CompanyProfile;
  activeSection?: string;
  lockedSection?: boolean;
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onNavigate?: (tab: string) => void;
  onNavigateTool?: (targetView: CalendarTargetView) => void;
  onRecordSale?: (saleData: {
    productId: string;
    quantity: number;
    clientId?: string;
  }) => { ok: boolean; error?: string };
}

export const BusinessManagementHub: React.FC<BusinessManagementHubProps> = ({
  profile,
  activeSection = 'empresa',
  lockedSection = false,
  onUpdateProfile,
  onNavigate,
  onNavigateTool,
  onRecordSale,
}) => {
  const [currentTab, setCurrentTab] = useState<string>(activeSection);

  React.useEffect(() => {
    if (activeSection) {
      setCurrentTab(activeSection);
    }
  }, [activeSection]);

  // Modal states
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<ClientItem | null>(null);
  const [clientForm, setClientForm] = useState<Partial<ClientItem>>({
    name: '',
    email: '',
    phone: '',
    category: 'Novo',
    totalSpent: 0,
    notes: '',
  });

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [productForm, setProductForm] = useState<Partial<ProductItem>>({
    name: '',
    type: 'Produto',
    category: 'Geral',
    price: 25,
    unitCost: 10,
    stock: 50,
    minStockAlert: 10,
    description: '',
  });

  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<FinancialTransaction | null>(null);
  const [txForm, setTxForm] = useState<Partial<FinancialTransaction>>({
    type: 'receita',
    description: '',
    amount: 100,
    category: 'Vendas',
    date: new Date().toISOString().split('T')[0],
  });

  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<MarketingCampaign | null>(null);
  const [campaignForm, setCampaignForm] = useState<Partial<MarketingCampaign>>({
    name: '',
    channel: 'Instagram',
    budget: 200,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    objective: 'Alcance & Conversões',
    reach: 0,
    clicks: 0,
    conversions: 0,
    revenueGenerated: 0,
  });

  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [memberForm, setMemberForm] = useState<Partial<TeamMember>>({
    name: '',
    role: '',
    department: 'Operações',
    email: '',
    monthlySalary: 1200,
    contractType: 'Full-time',
    startDate: new Date().toISOString().split('T')[0],
  });

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<BusinessGoal | null>(null);
  const [goalForm, setGoalForm] = useState<Partial<BusinessGoal>>({
    title: '',
    description: '',
    targetValue: 100,
    currentValue: 0,
    unit: 'vendas',
    deadline: new Date(Date.now() + 60 * 86400000).toISOString().split('T')[0],
    category: 'Vendas',
  });

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<PlanTask | null>(null);
  const [taskForm, setTaskForm] = useState<Partial<PlanTask>>({
    title: '',
    description: '',
    stage: 'Fase 1: Fundação',
    priority: 'Média',
    status: 'Pendente',
    deadline: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
    assignee: '',
  });

  const [saleProduct, setSaleProduct] = useState<ProductItem | null>(null);
  const [saleQty, setSaleQty] = useState<number>(1);
  const [saleClientId, setSaleClientId] = useState<string>('');
  const [saleError, setSaleError] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<{
    kind: 'client' | 'product' | 'tx' | 'campaign' | 'team' | 'goal' | 'task';
    id: string;
    label: string;
  } | null>(null);

  const clients = profile.clients || [];
  const products = profile.products || [];
  const transactions = profile.transactions || [];
  const campaigns = profile.campaigns || [];
  const socialAccounts = profile.socialAccounts || [];
  const team = profile.team || [];
  const goals = profile.goals || [];
  const tasks = profile.tasks || [];
  const objectives = profile.companyObjectives || [
    'Alcançar faturação sustentável no 1º ano',
    'Construir base leal de clientes',
  ];

  const totalReceitas = transactions
    .filter((t) => t.type === 'receita')
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const totalDespesas = transactions
    .filter((t) => t.type === 'despesa')
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
  const saldoAtual = totalReceitas - totalDespesas;
  const totalPayroll = team.reduce((sum, m) => sum + (Number(m.monthlySalary) || 0), 0);

  const managementTabs = [
    { id: 'empresa', label: 'Empresa', icon: Building2, count: null },
    { id: 'clientes', label: 'Clientes', icon: Users, count: clients.length },
    { id: 'produtos', label: 'Produtos/Serviços', icon: Package, count: products.length },
    { id: 'financas', label: 'Finanças', icon: DollarSign, count: `€${saldoAtual.toLocaleString()}` },
    { id: 'marketing', label: 'Marketing', icon: Megaphone, count: campaigns.length },
    { id: 'equipa', label: 'Equipa', icon: UserCheck, count: team.length },
    { id: 'objetivos', label: 'Objetivos', icon: Target, count: goals.filter((g) => !g.isCompleted).length },
    { id: 'plano', label: 'Plano', icon: ClipboardList, count: tasks.filter((t) => t.status !== 'Concluída').length },
  ];

  const microView = currentTab === 'equipa' ? 'equipa' : 'produtos';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5 overflow-x-hidden">
      <MicroWinStrip
        profile={profile}
        currentView={microView}
        onNavigate={(v) => onNavigateTool?.(v as CalendarTargetView)}
      />

      {/* Top Header of Management Hub */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="w-13 h-13 rounded-2xl bg-zinc-900 p-2 flex items-center justify-center shrink-0 border border-zinc-800">
            <BrandLogoRenderer
              logoUrl={profile.brand?.uploadedLogoUrl}
              iconName={profile.brand?.logoIcon || 'Building2'}
              brandName={profile.name}
              size="sm"
              variant="foil"
              color="#10B981"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 text-[11px] font-extrabold text-[#047857] dark:text-[#10B981] uppercase tracking-[0.12em] mb-0.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>Gestão</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
              {lockedSection && currentTab === 'produtos'
                ? 'Gerir Stock'
                : lockedSection && currentTab === 'equipa'
                ? 'Gerir Equipa'
                : `Gestão: ${profile.name || 'A Minha Empresa'}`}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
              {lockedSection && currentTab === 'produtos'
                ? 'Produtos, preços e quantidades.'
                : lockedSection && currentTab === 'equipa'
                ? 'Membros, cargos e salários.'
                : 'Controlo operacional da empresa.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!lockedSection && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('brand')}
              className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-zinc-800 dark:text-zinc-100 font-semibold text-xs flex items-center gap-2 border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
            >
              <Palette className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
              <span>Identidade &amp; Mockups</span>
            </button>
          )}

          <div className="bg-zinc-50 dark:bg-[#18181B] px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-right">
            <span className="text-[10px] uppercase font-bold text-zinc-400 block tracking-wider">
              Saldo em Caixa
            </span>
            <span
              className={`text-base font-bold tabular-nums ${
                saldoAtual >= 0
                  ? 'text-[#047857] dark:text-[#10B981]'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              €{saldoAtual.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation Bar */}
      {!lockedSection && (
        <div className="bg-zinc-100 dark:bg-[#111113] p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 flex items-center overflow-x-auto max-w-full gap-1">
          {managementTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCurrentTab(tab.id)}
                className={`min-h-[44px] sm:min-h-0 px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-50 shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-[#047857] dark:text-[#10B981]' : 'text-zinc-400'
                  }`}
                />
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-mono tabular-nums font-semibold ${
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-500/20 text-[#047857] dark:text-[#10B981]'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {currentTab === 'empresa' && (
        <ManagementEmpresaTab
          profile={profile}
          objectives={objectives}
          onUpdateProfile={onUpdateProfile}
        />
      )}

      {currentTab === 'clientes' && (
        <ManagementClientsTab
          profile={profile}
          clients={clients}
          onUpdateProfile={onUpdateProfile}
          onOpenNewClient={() => {
            setEditingClient(null);
            setClientForm({ name: '', email: '', phone: '', category: 'Novo', totalSpent: 0, notes: '' });
            setIsClientModalOpen(true);
          }}
          onOpenEditClient={(client) => {
            setEditingClient(client);
            setClientForm(client);
            setIsClientModalOpen(true);
          }}
          onRequestDeleteClient={(client) =>
            setPendingDelete({ kind: 'client', id: client.id, label: client.name })
          }
        />
      )}

      {currentTab === 'produtos' && (
        <ManagementProductsTab
          profile={profile}
          products={products}
          onUpdateProfile={onUpdateProfile}
          onOpenNewProduct={() => {
            setEditingProduct(null);
            setProductForm({
              name: '',
              type: 'Produto',
              category: 'Geral',
              price: 25,
              unitCost: 10,
              stock: 50,
              minStockAlert: 10,
              description: '',
            });
            setIsProductModalOpen(true);
          }}
          onOpenEditProduct={(p) => {
            setEditingProduct(p);
            setProductForm(p);
            setIsProductModalOpen(true);
          }}
          onOpenSellProduct={(p) => {
            setSaleProduct(p);
            setSaleQty(1);
            setSaleClientId('');
            setSaleError(null);
          }}
          onRequestDeleteProduct={(p) =>
            setPendingDelete({ kind: 'product', id: p.id, label: p.name })
          }
        />
      )}

      {currentTab === 'financas' && (
        <ManagementFinanceTab
          profile={profile}
          transactions={transactions}
          totalReceitas={totalReceitas}
          totalDespesas={totalDespesas}
          saldoAtual={saldoAtual}
          lucroLiquido={saldoAtual}
          onUpdateProfile={onUpdateProfile}
          onOpenNewTx={(type) => {
            setEditingTx(null);
            setTxForm({
              type,
              description: '',
              amount: type === 'receita' ? 100 : 50,
              category: type === 'receita' ? 'Vendas' : 'Operações',
              date: new Date().toISOString().split('T')[0],
            });
            setIsTxModalOpen(true);
          }}
          onOpenEditTx={(tx) => {
            setEditingTx(tx);
            setTxForm(tx);
            setIsTxModalOpen(true);
          }}
          onRequestDeleteTx={(tx) =>
            setPendingDelete({ kind: 'tx', id: tx.id, label: tx.description })
          }
        />
      )}

      {currentTab === 'marketing' && (
        <ManagementMarketingTab
          campaigns={campaigns}
          socialAccounts={socialAccounts}
          onUpdateProfile={onUpdateProfile}
          onOpenNewCampaign={() => {
            setEditingCampaign(null);
            setCampaignForm({
              name: '',
              channel: 'Instagram',
              budget: 150,
              startDate: new Date().toISOString().split('T')[0],
              endDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
              objective: 'Conversões',
              reach: 0,
              clicks: 0,
              conversions: 0,
              revenueGenerated: 0,
            });
            setIsCampaignModalOpen(true);
          }}
          onOpenEditCampaign={(cmp) => {
            setEditingCampaign(cmp);
            setCampaignForm(cmp);
            setIsCampaignModalOpen(true);
          }}
          onRequestDeleteCampaign={(cmp) =>
            setPendingDelete({ kind: 'campaign', id: cmp.id, label: cmp.name })
          }
        />
      )}

      {currentTab === 'equipa' && (
        <ManagementTeamTab
          profile={profile}
          team={team}
          totalPayroll={totalPayroll}
          onUpdateProfile={onUpdateProfile}
          onOpenNewMember={() => {
            setEditingMember(null);
            setMemberForm({
              name: '',
              role: '',
              department: 'Operações',
              email: '',
              monthlySalary: 1200,
              contractType: 'Full-time',
              startDate: new Date().toISOString().split('T')[0],
            });
            setIsTeamModalOpen(true);
          }}
          onOpenEditMember={(m) => {
            setEditingMember(m);
            setMemberForm(m);
            setIsTeamModalOpen(true);
          }}
          onRequestDeleteMember={(m) =>
            setPendingDelete({ kind: 'team', id: m.id, label: m.name })
          }
        />
      )}

      {currentTab === 'objetivos' && (
        <ManagementGoalsTab
          goals={goals}
          onUpdateProfile={onUpdateProfile}
          onOpenNewGoal={() => {
            setEditingGoal(null);
            setGoalForm({
              title: '',
              description: '',
              targetValue: 100,
              currentValue: 0,
              unit: 'vendas',
              deadline: new Date(Date.now() + 60 * 86400000).toISOString().split('T')[0],
              category: 'Vendas',
            });
            setIsGoalModalOpen(true);
          }}
          onOpenEditGoal={(goal) => {
            setEditingGoal(goal);
            setGoalForm(goal);
            setIsGoalModalOpen(true);
          }}
          onRequestDeleteGoal={(goal) =>
            setPendingDelete({ kind: 'goal', id: goal.id, label: goal.title })
          }
        />
      )}

      {currentTab === 'plano' && (
        <ManagementPlanTab
          tasks={tasks}
          onUpdateProfile={onUpdateProfile}
          onOpenNewTask={() => {
            setEditingTask(null);
            setTaskForm({
              title: '',
              description: '',
              stage: 'Fase 1: Fundação',
              priority: 'Média',
              status: 'Pendente',
              deadline: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
              assignee: '',
            });
            setIsTaskModalOpen(true);
          }}
          onOpenEditTask={(task) => {
            setEditingTask(task);
            setTaskForm(task);
            setIsTaskModalOpen(true);
          }}
          onRequestDeleteTask={(task) =>
            setPendingDelete({ kind: 'task', id: task.id, label: task.title })
          }
        />
      )}

      <ManagementModals
        isClientModalOpen={isClientModalOpen}
        editingClient={editingClient}
        clientForm={clientForm}
        setClientForm={setClientForm}
        onCloseClientModal={() => setIsClientModalOpen(false)}
        onSaveClient={() => {
          if (!clientForm.name?.trim()) return;
          if (editingClient) {
            onUpdateProfile({
              clients: clients.map((c) =>
                c.id === editingClient.id ? ({ ...c, ...clientForm } as ClientItem) : c
              ),
            });
          } else {
            const newC: ClientItem = {
              id: `cli-${Date.now()}`,
              name: clientForm.name.trim(),
              email: clientForm.email || '',
              phone: clientForm.phone || '',
              category: (clientForm.category as ClientCategory) || 'Novo',
              totalSpent: Number(clientForm.totalSpent) || 0,
              notes: clientForm.notes || '',
              createdAt: new Date().toISOString().split('T')[0],
            };
            onUpdateProfile({ clients: [...clients, newC] });
          }
          setIsClientModalOpen(false);
        }}
        isProductModalOpen={isProductModalOpen}
        editingProduct={editingProduct}
        productForm={productForm}
        setProductForm={setProductForm}
        onCloseProductModal={() => setIsProductModalOpen(false)}
        onSaveProduct={() => {
          if (!productForm.name?.trim()) return;
          if (editingProduct) {
            onUpdateProfile({
              products: products.map((p) =>
                p.id === editingProduct.id ? ({ ...p, ...productForm } as ProductItem) : p
              ),
            });
          } else {
            const newP: ProductItem = {
              id: `prod-${Date.now()}`,
              name: productForm.name.trim(),
              type: productForm.type || 'Produto',
              category: productForm.category || 'Geral',
              price: Number(productForm.price) || 0,
              unitCost: Number(productForm.unitCost) || 0,
              stock: Number(productForm.stock) || 0,
              minStockAlert: Number(productForm.minStockAlert) || 10,
              description: productForm.description || '',
            };
            onUpdateProfile({ products: [...products, newP] });
          }
          setIsProductModalOpen(false);
        }}
        isTxModalOpen={isTxModalOpen}
        editingTx={editingTx}
        txForm={txForm}
        setTxForm={setTxForm}
        onCloseTxModal={() => setIsTxModalOpen(false)}
        onSaveTx={() => {
          if (!txForm.description?.trim()) return;
          if (editingTx) {
            onUpdateProfile({
              transactions: transactions.map((t) =>
                t.id === editingTx.id ? ({ ...t, ...txForm } as FinancialTransaction) : t
              ),
            });
          } else {
            const newTx: FinancialTransaction = {
              id: `tx-${Date.now()}`,
              type: txForm.type || 'receita',
              description: txForm.description.trim(),
              amount: Number(txForm.amount) || 0,
              category: txForm.category || 'Geral',
              date: txForm.date || new Date().toISOString().split('T')[0],
            };
            onUpdateProfile({ transactions: [...transactions, newTx] });
          }
          setIsTxModalOpen(false);
        }}
        isCampaignModalOpen={isCampaignModalOpen}
        editingCampaign={editingCampaign}
        campaignForm={campaignForm}
        setCampaignForm={setCampaignForm}
        onCloseCampaignModal={() => setIsCampaignModalOpen(false)}
        onSaveCampaign={() => {
          if (!campaignForm.name?.trim()) return;
          if (editingCampaign) {
            onUpdateProfile({
              campaigns: campaigns.map((c) =>
                c.id === editingCampaign.id ? ({ ...c, ...campaignForm } as MarketingCampaign) : c
              ),
            });
          } else {
            const newCmp: MarketingCampaign = {
              id: `cmp-${Date.now()}`,
              name: campaignForm.name.trim(),
              channel: campaignForm.channel || 'Instagram',
              budget: Number(campaignForm.budget) || 0,
              startDate: campaignForm.startDate || new Date().toISOString().split('T')[0],
              endDate: campaignForm.endDate || new Date().toISOString().split('T')[0],
              objective: campaignForm.objective || 'Vendas',
              reach: Number(campaignForm.reach) || 0,
              clicks: Number(campaignForm.clicks) || 0,
              conversions: Number(campaignForm.conversions) || 0,
              revenueGenerated: Number(campaignForm.revenueGenerated) || 0,
            };
            onUpdateProfile({ campaigns: [...campaigns, newCmp] });
          }
          setIsCampaignModalOpen(false);
        }}
        isTeamModalOpen={isTeamModalOpen}
        editingMember={editingMember}
        memberForm={memberForm}
        setMemberForm={setMemberForm}
        onCloseTeamModal={() => setIsTeamModalOpen(false)}
        onSaveMember={() => {
          if (!memberForm.name?.trim()) return;
          if (editingMember) {
            onUpdateProfile({
              team: team.map((m) =>
                m.id === editingMember.id ? ({ ...m, ...memberForm } as TeamMember) : m
              ),
            });
          } else {
            const newM: TeamMember = {
              id: `tm-${Date.now()}`,
              name: memberForm.name.trim(),
              role: memberForm.role || 'Colaborador',
              department: memberForm.department || 'Geral',
              email: memberForm.email || '',
              monthlySalary: Number(memberForm.monthlySalary) || 0,
              contractType: memberForm.contractType || 'Full-time',
              startDate: memberForm.startDate || new Date().toISOString().split('T')[0],
            };
            onUpdateProfile({ team: [...team, newM] });
          }
          setIsTeamModalOpen(false);
        }}
        isGoalModalOpen={isGoalModalOpen}
        editingGoal={editingGoal}
        goalForm={goalForm}
        setGoalForm={setGoalForm}
        onCloseGoalModal={() => setIsGoalModalOpen(false)}
        onSaveGoal={() => {
          if (!goalForm.title?.trim()) return;
          if (editingGoal) {
            onUpdateProfile({
              goals: goals.map((g) =>
                g.id === editingGoal.id ? ({ ...g, ...goalForm } as BusinessGoal) : g
              ),
            });
          } else {
            const newGoal: BusinessGoal = {
              id: `goal-${Date.now()}`,
              title: goalForm.title.trim(),
              description: goalForm.description || '',
              targetValue: Number(goalForm.targetValue) || 100,
              currentValue: Number(goalForm.currentValue) || 0,
              unit: goalForm.unit || 'unid',
              deadline: goalForm.deadline || new Date().toISOString().split('T')[0],
              category: goalForm.category || 'Vendas',
              isCompleted: false,
            };
            onUpdateProfile({ goals: [...goals, newGoal] });
          }
          setIsGoalModalOpen(false);
        }}
        isTaskModalOpen={isTaskModalOpen}
        editingTask={editingTask}
        taskForm={taskForm}
        setTaskForm={setTaskForm}
        onCloseTaskModal={() => setIsTaskModalOpen(false)}
        onSaveTask={() => {
          if (!taskForm.title?.trim()) return;
          if (editingTask) {
            onUpdateProfile({
              tasks: tasks.map((t) =>
                t.id === editingTask.id ? ({ ...t, ...taskForm } as PlanTask) : t
              ),
            });
          } else {
            const newT: PlanTask = {
              id: `tsk-${Date.now()}`,
              title: taskForm.title.trim(),
              description: taskForm.description || '',
              stage: taskForm.stage || 'Fase 1: Fundação',
              priority: taskForm.priority || 'Média',
              status: taskForm.status || 'Pendente',
              deadline: taskForm.deadline || new Date().toISOString().split('T')[0],
              assignee: taskForm.assignee || '',
            };
            onUpdateProfile({ tasks: [...tasks, newT] });
          }
          setIsTaskModalOpen(false);
        }}
        saleProduct={saleProduct}
        saleQty={saleQty}
        setSaleQty={setSaleQty}
        saleClientId={saleClientId}
        setSaleClientId={setSaleClientId}
        saleError={saleError}
        clients={clients}
        onCloseSaleModal={() => setSaleProduct(null)}
        onConfirmSale={() => {
          if (!saleProduct) return;
          if (onRecordSale) {
            const res = onRecordSale({
              productId: saleProduct.id,
              quantity: saleQty,
              clientId: saleClientId || undefined,
            });
            if (!res.ok) {
              setSaleError(res.error || 'Erro ao registar venda.');
              return;
            }
            setSaleProduct(null);
          } else {
            if (saleProduct.type === 'Produto' && saleQty > saleProduct.stock) {
              setSaleError('Stock insuficiente para esta quantidade.');
              return;
            }
            const updatedProducts = products.map((p) =>
              p.id === saleProduct.id && p.type === 'Produto'
                ? { ...p, stock: Math.max(0, p.stock - saleQty) }
                : p
            );
            const newTx: FinancialTransaction = {
              id: `tx-${Date.now()}`,
              type: 'receita',
              description: `Venda: ${saleQty}× ${saleProduct.name}`,
              amount: saleProduct.price * saleQty,
              category: 'Vendas',
              date: new Date().toISOString().split('T')[0],
            };
            onUpdateProfile({
              products: updatedProducts,
              transactions: [newTx, ...transactions],
            });
            setSaleProduct(null);
          }
        }}
      />

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        title="Confirmar eliminação"
        message={
          pendingDelete
            ? `Tens a certeza que queres remover "${pendingDelete.label}"?`
            : ''
        }
        confirmLabel="Remover"
        tone="danger"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          if (pendingDelete.kind === 'product') {
            onUpdateProfile({ products: products.filter((item) => item.id !== pendingDelete.id) });
          } else if (pendingDelete.kind === 'team') {
            onUpdateProfile({ team: team.filter((item) => item.id !== pendingDelete.id) });
          } else if (pendingDelete.kind === 'client') {
            onUpdateProfile({ clients: clients.filter((item) => item.id !== pendingDelete.id) });
          } else if (pendingDelete.kind === 'tx') {
            onUpdateProfile({ transactions: transactions.filter((item) => item.id !== pendingDelete.id) });
          } else if (pendingDelete.kind === 'campaign') {
            onUpdateProfile({ campaigns: campaigns.filter((item) => item.id !== pendingDelete.id) });
          } else if (pendingDelete.kind === 'goal') {
            onUpdateProfile({ goals: goals.filter((item) => item.id !== pendingDelete.id) });
          } else if (pendingDelete.kind === 'task') {
            onUpdateProfile({ tasks: tasks.filter((item) => item.id !== pendingDelete.id) });
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
