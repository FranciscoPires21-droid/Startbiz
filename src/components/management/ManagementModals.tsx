import React, { useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import {
  BusinessGoal,
  ClientCategory,
  ClientItem,
  FinancialTransaction,
  MarketingCampaign,
  PlanTask,
  ProductItem,
  ProductType,
  TaskPriority,
  TaskStatus,
  TeamMember,
} from '../../types';

interface ManagementModalsProps {
  // Client Modal
  isClientModalOpen: boolean;
  editingClient: ClientItem | null;
  clientForm: Partial<ClientItem>;
  setClientForm: React.Dispatch<React.SetStateAction<Partial<ClientItem>>>;
  onCloseClientModal: () => void;
  onSaveClient: () => void;

  // Product Modal
  isProductModalOpen: boolean;
  editingProduct: ProductItem | null;
  productForm: Partial<ProductItem>;
  setProductForm: React.Dispatch<React.SetStateAction<Partial<ProductItem>>>;
  onCloseProductModal: () => void;
  onSaveProduct: () => void;

  // Transaction Modal
  isTxModalOpen: boolean;
  editingTx: FinancialTransaction | null;
  txForm: Partial<FinancialTransaction>;
  setTxForm: React.Dispatch<React.SetStateAction<Partial<FinancialTransaction>>>;
  onCloseTxModal: () => void;
  onSaveTx: () => void;

  // Campaign Modal
  isCampaignModalOpen: boolean;
  editingCampaign: MarketingCampaign | null;
  campaignForm: Partial<MarketingCampaign>;
  setCampaignForm: React.Dispatch<React.SetStateAction<Partial<MarketingCampaign>>>;
  onCloseCampaignModal: () => void;
  onSaveCampaign: () => void;

  // Team Modal
  isTeamModalOpen: boolean;
  editingMember: TeamMember | null;
  memberForm: Partial<TeamMember>;
  setMemberForm: React.Dispatch<React.SetStateAction<Partial<TeamMember>>>;
  onCloseTeamModal: () => void;
  onSaveMember: () => void;

  // Goal Modal
  isGoalModalOpen: boolean;
  editingGoal: BusinessGoal | null;
  goalForm: Partial<BusinessGoal>;
  setGoalForm: React.Dispatch<React.SetStateAction<Partial<BusinessGoal>>>;
  onCloseGoalModal: () => void;
  onSaveGoal: () => void;

  // Task Modal
  isTaskModalOpen: boolean;
  editingTask: PlanTask | null;
  taskForm: Partial<PlanTask>;
  setTaskForm: React.Dispatch<React.SetStateAction<Partial<PlanTask>>>;
  onCloseTaskModal: () => void;
  onSaveTask: () => void;

  // Quick Sale Modal
  saleProduct: ProductItem | null;
  saleQty: number;
  setSaleQty: React.Dispatch<React.SetStateAction<number>>;
  saleClientId: string;
  setSaleClientId: React.Dispatch<React.SetStateAction<string>>;
  saleError: string | null;
  clients: ClientItem[];
  onCloseSaleModal: () => void;
  onConfirmSale: () => void;
}

export const ManagementModals: React.FC<ManagementModalsProps> = ({
  isClientModalOpen,
  editingClient,
  clientForm,
  setClientForm,
  onCloseClientModal,
  onSaveClient,
  isProductModalOpen,
  editingProduct,
  productForm,
  setProductForm,
  onCloseProductModal,
  onSaveProduct,
  isTxModalOpen,
  editingTx,
  txForm,
  setTxForm,
  onCloseTxModal,
  onSaveTx,
  isCampaignModalOpen,
  editingCampaign,
  campaignForm,
  setCampaignForm,
  onCloseCampaignModal,
  onSaveCampaign,
  isTeamModalOpen,
  editingMember,
  memberForm,
  setMemberForm,
  onCloseTeamModal,
  onSaveMember,
  isGoalModalOpen,
  editingGoal,
  goalForm,
  setGoalForm,
  onCloseGoalModal,
  onSaveGoal,
  isTaskModalOpen,
  editingTask,
  taskForm,
  setTaskForm,
  onCloseTaskModal,
  onSaveTask,
  saleProduct,
  saleQty,
  setSaleQty,
  saleClientId,
  setSaleClientId,
  saleError,
  clients,
  onCloseSaleModal,
  onConfirmSale,
}) => {
  const anyModalOpen =
    isClientModalOpen ||
    isProductModalOpen ||
    isTxModalOpen ||
    isCampaignModalOpen ||
    isTeamModalOpen ||
    isGoalModalOpen ||
    isTaskModalOpen ||
    Boolean(saleProduct);

  useEffect(() => {
    if (!anyModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      if (saleProduct) onCloseSaleModal();
      else if (isTaskModalOpen) onCloseTaskModal();
      else if (isGoalModalOpen) onCloseGoalModal();
      else if (isTeamModalOpen) onCloseTeamModal();
      else if (isCampaignModalOpen) onCloseCampaignModal();
      else if (isTxModalOpen) onCloseTxModal();
      else if (isProductModalOpen) onCloseProductModal();
      else if (isClientModalOpen) onCloseClientModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    anyModalOpen,
    saleProduct,
    isTaskModalOpen,
    isGoalModalOpen,
    isTeamModalOpen,
    isCampaignModalOpen,
    isTxModalOpen,
    isProductModalOpen,
    isClientModalOpen,
    onCloseSaleModal,
    onCloseTaskModal,
    onCloseGoalModal,
    onCloseTeamModal,
    onCloseCampaignModal,
    onCloseTxModal,
    onCloseProductModal,
    onCloseClientModal,
  ]);

  return (
    <>
      {/* Modal Cliente */}
      {isClientModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingClient ? 'Editar Cliente' : 'Adicionar Novo Cliente'}
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseClientModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              {editingClient ? 'Editar Cliente' : 'Adicionar Novo Cliente'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Nome Completo
                </label>
                <input
                  type="text"
                  value={clientForm.name || ''}
                  onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={clientForm.email || ''}
                    onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Telefone
                  </label>
                  <input
                    type="text"
                    value={clientForm.phone || ''}
                    onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Categoria
                  </label>
                  <select
                    value={clientForm.category || 'Novo'}
                    onChange={(e) =>
                      setClientForm({ ...clientForm, category: e.target.value as ClientCategory })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  >
                    <option value="VIP">VIP</option>
                    <option value="Recorrente">Recorrente</option>
                    <option value="B2B">B2B</option>
                    <option value="Lead">Lead</option>
                    <option value="Novo">Novo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Total Gasto (€)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={clientForm.totalSpent || 0}
                    onChange={(e) =>
                      setClientForm({ ...clientForm, totalSpent: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Notas / Observações
                </label>
                <textarea
                  rows={2}
                  value={clientForm.notes || ''}
                  onChange={(e) => setClientForm({ ...clientForm, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs resize-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseClientModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onSaveClient}
                className="min-h-[40px] px-5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                Guardar Cliente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Produto/Serviço */}
      {isProductModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingProduct ? 'Editar Produto/Serviço' : 'Adicionar Novo Produto/Serviço'}
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseProductModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {editingProduct ? 'Editar Produto/Serviço' : 'Adicionar Novo Produto/Serviço'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Nome do Item
                </label>
                <input
                  type="text"
                  value={productForm.name || ''}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Tipo
                  </label>
                  <select
                    value={productForm.type || 'Produto'}
                    onChange={(e) =>
                      setProductForm({ ...productForm, type: e.target.value as ProductType })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  >
                    <option value="Produto">Produto</option>
                    <option value="Serviço">Serviço</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Categoria
                  </label>
                  <input
                    type="text"
                    value={productForm.category || ''}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Preço de Venda (€)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={productForm.price ?? 0}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-black tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Custo Unitário (€)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={productForm.unitCost ?? 0}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        unitCost: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                  />
                </div>
              </div>
              {productForm.type === 'Produto' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                      Stock Inicial
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={productForm.stock ?? 0}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          stock: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                      Alerta Stock Mínimo
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={productForm.minStockAlert ?? 10}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          minStockAlert: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                    />
                  </div>
                </div>
              )}
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Descrição
                </label>
                <textarea
                  rows={2}
                  value={productForm.description || ''}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs resize-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseProductModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onSaveProduct}
                className="min-h-[40px] px-5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                Guardar Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Finança (Receita/Despesa) */}
      {isTxModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Movimento Financeiro"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseTxModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              {editingTx
                ? 'Editar Movimento Financeiro'
                : `Adicionar ${txForm.type === 'receita' ? 'Receita' : 'Despesa'}`}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Descrição
                </label>
                <input
                  type="text"
                  value={txForm.description || ''}
                  onChange={(e) => setTxForm({ ...txForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  placeholder="Ex: Venda de produtos / Renda..."
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Valor (€)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={txForm.amount || 0}
                    onChange={(e) =>
                      setTxForm({ ...txForm, amount: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] rounded-xl text-xs font-black text-slate-900 dark:text-white tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Categoria
                  </label>
                  <input
                    type="text"
                    value={txForm.category || ''}
                    onChange={(e) => setTxForm({ ...txForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Data
                </label>
                <input
                  type="date"
                  value={txForm.date || ''}
                  onChange={(e) => setTxForm({ ...txForm, date: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseTxModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onSaveTx}
                className="min-h-[40px] px-5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                Guardar Valor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Campanha */}
      {isCampaignModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Campanha de Marketing"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseCampaignModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              {editingCampaign ? 'Editar Campanha & Resultados' : 'Adicionar Campanha de Marketing'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Nome da Campanha
                </label>
                <input
                  type="text"
                  value={campaignForm.name || ''}
                  onChange={(e) => setCampaignForm({ ...campaignForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Canal / Rede
                  </label>
                  <input
                    type="text"
                    value={campaignForm.channel || ''}
                    onChange={(e) => setCampaignForm({ ...campaignForm, channel: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                    placeholder="Instagram / Google / TikTok..."
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Orçamento (€)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={campaignForm.budget || 0}
                    onChange={(e) =>
                      setCampaignForm({
                        ...campaignForm,
                        budget: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Alcance / Impressões
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={campaignForm.reach || 0}
                    onChange={(e) =>
                      setCampaignForm({
                        ...campaignForm,
                        reach: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Cliques
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={campaignForm.clicks || 0}
                    onChange={(e) =>
                      setCampaignForm({
                        ...campaignForm,
                        clicks: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs tabular-nums"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Vendas / Conversões
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={campaignForm.conversions || 0}
                    onChange={(e) =>
                      setCampaignForm({
                        ...campaignForm,
                        conversions: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Receita Gerada (€)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={campaignForm.revenueGenerated || 0}
                    onChange={(e) =>
                      setCampaignForm({
                        ...campaignForm,
                        revenueGenerated: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseCampaignModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onSaveCampaign}
                className="min-h-[40px] px-5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                Guardar Campanha
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Funcionário Equipa */}
      {isTeamModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingMember ? 'Editar Funcionário' : 'Adicionar Membro à Equipa'}
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseTeamModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {editingMember ? 'Editar Funcionário' : 'Adicionar Membro à Equipa'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Nome
                </label>
                <input
                  type="text"
                  value={memberForm.name || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Cargo
                  </label>
                  <input
                    type="text"
                    value={memberForm.role || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                    placeholder="Ex: Gestor de Marketing"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Salário Mensal (€)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={memberForm.monthlySalary ?? 0}
                    onChange={(e) =>
                      setMemberForm({
                        ...memberForm,
                        monthlySalary: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-bold tabular-nums"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Departamento
                  </label>
                  <input
                    type="text"
                    value={memberForm.department || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, department: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Tipo de Contrato
                  </label>
                  <select
                    value={memberForm.contractType || 'Full-time'}
                    onChange={(e) =>
                      setMemberForm({
                        ...memberForm,
                        contractType: e.target.value as TeamMember['contractType'],
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Estágio">Estágio</option>
                    <option value="Fundador">Fundador</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={memberForm.email || ''}
                  onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseTeamModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onSaveMember}
                className="min-h-[40px] px-5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                Guardar Funcionário
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Objetivo */}
      {isGoalModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingGoal ? 'Editar Objetivo' : 'Criar Novo Objetivo'}
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseGoalModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              {editingGoal ? 'Editar Objetivo' : 'Criar Novo Objetivo'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Título do Objetivo
                </label>
                <input
                  type="text"
                  value={goalForm.title || ''}
                  onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Meta / Alvo
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={goalForm.targetValue || 0}
                    onChange={(e) =>
                      setGoalForm({
                        ...goalForm,
                        targetValue: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Valor Atual
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={goalForm.currentValue || 0}
                    onChange={(e) =>
                      setGoalForm({
                        ...goalForm,
                        currentValue: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Unidade
                  </label>
                  <input
                    type="text"
                    value={goalForm.unit || ''}
                    onChange={(e) => setGoalForm({ ...goalForm, unit: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                    placeholder="vendas / € / un"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Prazo
                  </label>
                  <input
                    type="date"
                    value={goalForm.deadline || ''}
                    onChange={(e) => setGoalForm({ ...goalForm, deadline: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Categoria
                  </label>
                  <select
                    value={goalForm.category || 'Vendas'}
                    onChange={(e) =>
                      setGoalForm({
                        ...goalForm,
                        category: e.target.value as BusinessGoal['category'],
                      })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  >
                    <option value="Vendas">Vendas</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Produto">Produto</option>
                    <option value="Equipa">Equipa</option>
                    <option value="Geral">Geral</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseGoalModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onSaveGoal}
                className="min-h-[40px] px-5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                Guardar Objetivo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Tarefa Plano */}
      {isTaskModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingTask ? 'Editar Tarefa' : 'Adicionar Nova Tarefa'}
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseTaskModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              {editingTask ? 'Editar Tarefa' : 'Adicionar Nova Tarefa'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Título da Tarefa
                </label>
                <input
                  type="text"
                  value={taskForm.title || ''}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Etapa / Fase
                  </label>
                  <select
                    value={taskForm.stage || 'Fase 1: Fundação'}
                    onChange={(e) => setTaskForm({ ...taskForm, stage: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  >
                    <option value="Fase 1: Fundação">Fase 1: Fundação</option>
                    <option value="Fase 2: Lançamento">Fase 2: Lançamento</option>
                    <option value="Fase 3: Crescimento">Fase 3: Crescimento</option>
                    <option value="Fase 4: Expansão">Fase 4: Expansão</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Prioridade
                  </label>
                  <select
                    value={taskForm.priority || 'Média'}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, priority: e.target.value as TaskPriority })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  >
                    <option value="Baixa">Baixa</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                    <option value="Urgente">Urgente</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Estado
                  </label>
                  <select
                    value={taskForm.status || 'Pendente'}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, status: e.target.value as TaskStatus })
                    }
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                  >
                    <option value="Pendente">Pendente</option>
                    <option value="Em Progresso">Em Progresso</option>
                    <option value="Em Revisão">Em Revisão</option>
                    <option value="Concluída">Concluída</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                    Prazo
                  </label>
                  <input
                    type="date"
                    value={taskForm.deadline || ''}
                    onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Responsável
                </label>
                <input
                  type="text"
                  value={taskForm.assignee || ''}
                  onChange={(e) => setTaskForm({ ...taskForm, assignee: e.target.value })}
                  className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs"
                  placeholder="Nome do colaborador..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseTaskModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onSaveTask}
                className="min-h-[40px] px-5 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl cursor-pointer"
              >
                <span>Guardar Tarefa</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Venda Rápida de Produto */}
      {saleProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Registar Venda"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseSaleModal();
          }}
        >
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-500" />
                <span>Registar Venda</span>
              </h3>
              <button
                type="button"
                onClick={onCloseSaleModal}
                aria-label="Fechar modal de venda"
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-xs space-y-1">
              <p className="font-bold text-slate-900 dark:text-white">{saleProduct.name}</p>
              <p className="text-slate-500 dark:text-slate-300 tabular-nums">
                Preço: €{saleProduct.price} · Disponível:{' '}
                {saleProduct.type === 'Produto' ? `${saleProduct.stock} un.` : 'Serviço'}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Quantidade
                </label>
                <input
                  type="number"
                  min={1}
                  max={saleProduct.type === 'Produto' ? Math.max(1, saleProduct.stock) : 999}
                  value={saleQty}
                  onChange={(e) => setSaleQty(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-full min-h-[42px] px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase block mb-1">
                  Cliente (opcional)
                </label>
                <select
                  value={saleClientId}
                  onChange={(e) => setSaleClientId(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-slate-900 dark:text-white rounded-xl text-xs font-bold"
                >
                  <option value="">Cliente ocasional</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-between text-xs tabular-nums">
                <span className="text-emerald-900 dark:text-emerald-200 font-semibold">Total:</span>
                <span className="font-extrabold text-emerald-700 dark:text-emerald-300">
                  €
                  {(saleProduct.price * saleQty).toLocaleString('pt-PT', {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              {saleError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {saleError}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCloseSaleModal}
                className="min-h-[40px] px-4 py-2 bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onConfirmSale}
                className="min-h-[40px] px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Confirmar Venda
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
