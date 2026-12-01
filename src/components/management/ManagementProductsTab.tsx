import React from 'react';
import {
  Plus,
  Package,
  ShoppingBag,
  Edit2,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { CompanyProfile, ProductItem } from '../../types';

interface ManagementProductsTabProps {
  profile: CompanyProfile;
  products: ProductItem[];
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onOpenNewProduct: () => void;
  onOpenEditProduct: (product: ProductItem) => void;
  onOpenSellProduct: (product: ProductItem) => void;
  onRequestDeleteProduct: (product: ProductItem) => void;
}

export const ManagementProductsTab: React.FC<ManagementProductsTabProps> = ({
  profile,
  products,
  onUpdateProfile,
  onOpenNewProduct,
  onOpenEditProduct,
  onOpenSellProduct,
  onRequestDeleteProduct,
}) => {
  const handleAddSampleProduct = () => {
    const baseName = profile.productService?.trim()
      ? profile.productService.trim().split(/[,.;]/)[0].slice(0, 38)
      : `Oferta Principal ${profile.name || 'StartBiz'}`;
    const basePrice = Math.max(15, profile.financials?.averagePrice || 29);
    const sampleItem: ProductItem = {
      id: `prod-${Date.now()}`,
      name: baseName,
      type:
        profile.businessArea === 'Serviços' || profile.businessArea === 'Educação'
          ? 'Serviço'
          : 'Produto',
      category: profile.businessArea || 'Geral',
      price: basePrice,
      unitCost: Math.round(basePrice * 0.3),
      stock: 40,
      minStockAlert: 8,
      description: 'Gerado automaticamente com margem recomendada — edita livremente.',
    };
    onUpdateProfile({ products: [sampleItem, ...products] });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div>
          <h2 className="text-base font-extrabold text-zinc-900 dark:text-zinc-50">
            Catálogo de Produtos &amp; Serviços
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Gere preços, custos unitários, stock e regista vendas com atualização automática.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAddSampleProduct}
            className="min-h-[40px] px-3.5 py-2 bg-zinc-100 dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors duration-150"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
            <span>Adicionar Exemplo</span>
          </button>

          <button
            type="button"
            onClick={onOpenNewProduct}
            className="min-h-[40px] px-4 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors duration-150"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar Produto/Serviço</span>
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-white dark:bg-[#111113] p-10 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 text-center space-y-3">
          <Package className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto" />
          <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            Sem produtos ou serviços registados
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Cria o primeiro item manualmente ou gera um exemplo em 1 clique para começar a simular vendas e stock.
          </p>
          <button
            type="button"
            onClick={handleAddSampleProduct}
            className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#032217] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Adicionar 1º Produto Exemplo</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => {
            const margem = p.price - p.unitCost;
            const margemPct = p.price > 0 ? ((margem / p.price) * 100).toFixed(0) : '0';
            const isLowStock = p.type === 'Produto' && p.stock <= (p.minStockAlert || 10);

            return (
              <div
                key={p.id}
                className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between space-y-4 hover:border-[#047857] dark:hover:border-[#10B981] transition-colors duration-150"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {p.type} · {p.category}
                    </span>
                    {p.type === 'Produto' && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md tabular-nums ${
                          p.stock <= 0
                            ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                            : isLowStock
                            ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                            : 'bg-emerald-100 dark:bg-emerald-500/20 text-[#047857] dark:text-[#10B981]'
                        }`}
                      >
                        {p.stock <= 0 ? 'Esgotado' : `${p.stock} em stock`}
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-base text-zinc-900 dark:text-zinc-50 leading-snug">
                    {p.name}
                  </h3>
                  {p.description && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                      {p.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
                    <div className="bg-zinc-50 dark:bg-[#18181B] p-2.5 rounded-xl border border-zinc-200/70 dark:border-zinc-800">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                        Preço de Venda
                      </span>
                      <span className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                        €{p.price}
                      </span>
                    </div>
                    <div className="bg-zinc-50 dark:bg-[#18181B] p-2.5 rounded-xl border border-zinc-200/70 dark:border-zinc-800">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                        Margem / Lucro
                      </span>
                      <span className="font-black text-[#047857] dark:text-[#10B981] text-sm">
                        €{margem} ({margemPct}%)
                      </span>
                    </div>
                  </div>

                  {p.type === 'Produto' && (
                    <div className="flex items-center justify-between bg-zinc-50 dark:bg-[#18181B] p-2 rounded-xl text-xs border border-zinc-200/70 dark:border-zinc-800">
                      <span className="font-bold text-zinc-600 dark:text-zinc-300">
                        Stock rápido:
                      </span>
                      <div className="flex items-center gap-1.5 tabular-nums">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = products.map((item) =>
                              item.id === p.id
                                ? { ...item, stock: Math.max(0, item.stock - 1) }
                                : item
                            );
                            onUpdateProfile({ products: updated });
                          }}
                          className="w-7 h-7 rounded-lg bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-bold hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-bold text-zinc-900 dark:text-zinc-100">
                          {p.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = products.map((item) =>
                              item.id === p.id ? { ...item, stock: item.stock + 1 } : item
                            );
                            onUpdateProfile({ products: updated });
                          }}
                          className="w-7 h-7 rounded-lg bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-bold hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenSellProduct(p)}
                      disabled={p.type === 'Produto' && p.stock <= 0}
                      className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] disabled:opacity-40 text-white dark:text-[#032217] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Vender</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenEditProduct(p)}
                        className="text-xs font-bold text-[#047857] dark:text-[#10B981] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestDeleteProduct(p)}
                        className="p-1.5 text-rose-500 hover:text-rose-400 cursor-pointer"
                        title="Remover"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
