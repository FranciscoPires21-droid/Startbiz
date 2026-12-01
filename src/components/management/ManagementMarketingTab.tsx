import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { CompanyProfile, MarketingCampaign, SocialMediaAccount } from '../../types';

interface ManagementMarketingTabProps {
  campaigns: MarketingCampaign[];
  socialAccounts: SocialMediaAccount[];
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
  onOpenNewCampaign: () => void;
  onOpenEditCampaign: (campaign: MarketingCampaign) => void;
  onRequestDeleteCampaign: (campaign: MarketingCampaign) => void;
}

export const ManagementMarketingTab: React.FC<ManagementMarketingTabProps> = ({
  campaigns,
  socialAccounts,
  onUpdateProfile,
  onOpenNewCampaign,
  onOpenEditCampaign,
  onRequestDeleteCampaign,
}) => {
  const [newSocialHandle, setNewSocialHandle] = useState('');
  const [newSocialPlatform, setNewSocialPlatform] =
    useState<SocialMediaAccount['platform']>('Instagram');

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div>
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50">
            Campanhas &amp; Redes Sociais
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Gere orçamentos de marketing, canais e registo de resultados (ROI).
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenNewCampaign}
          className="px-4 py-2.5 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Campanha</span>
        </button>
      </div>

      <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
        <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-50">
          Canais &amp; Redes Sociais Oficiais
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {socialAccounts.map((acc) => (
            <div
              key={acc.id}
              className="p-3.5 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-bold text-[#047857] dark:text-[#10B981] uppercase block">
                  {acc.platform}
                </span>
                <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                  {acc.handle}
                </span>
                {acc.followers && (
                  <span className="text-[10px] text-zinc-400 block tabular-nums">
                    {acc.followers.toLocaleString()} seguidores
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateProfile({
                    socialAccounts: socialAccounts.filter((s) => s.id !== acc.id),
                  })
                }
                className="p-1 text-zinc-400 hover:text-rose-500 cursor-pointer"
                title="Remover rede social"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          <div className="p-3 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 flex items-center gap-2">
            <select
              value={newSocialPlatform}
              onChange={(e) =>
                setNewSocialPlatform(e.target.value as SocialMediaAccount['platform'])
              }
              className="text-xs border border-zinc-200 dark:border-zinc-700 rounded-lg px-2 py-1 bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 font-medium"
            >
              <option value="Instagram">Instagram</option>
              <option value="TikTok">TikTok</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="YouTube">YouTube</option>
              <option value="WhatsApp">WhatsApp</option>
            </select>
            <input
              type="text"
              value={newSocialHandle}
              onChange={(e) => setNewSocialHandle(e.target.value)}
              placeholder="@handle"
              className="text-xs px-2 py-1 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 rounded-lg flex-1 min-w-0"
            />
            <button
              type="button"
              onClick={() => {
                if (!newSocialHandle.trim()) return;
                const newAcc: SocialMediaAccount = {
                  id: `soc-${Date.now()}`,
                  platform: newSocialPlatform,
                  handle: newSocialHandle.trim(),
                  url: `https://${newSocialPlatform.toLowerCase()}.com/${newSocialHandle.replace('@', '')}`,
                };
                onUpdateProfile({ socialAccounts: [...socialAccounts, newAcc] });
                setNewSocialHandle('');
              }}
              className="p-1 bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {campaigns.map((cmp) => {
          const roi =
            cmp.budget > 0
              ? (((cmp.revenueGenerated - cmp.budget) / cmp.budget) * 100).toFixed(0)
              : '0';

          return (
            <div
              key={cmp.id}
              className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#047857] dark:text-[#10B981]">
                    {cmp.channel}
                  </span>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-50 mt-0.5">
                    {cmp.name}
                  </h3>
                </div>
                <span className="font-extrabold text-sm text-zinc-800 dark:text-zinc-100 tabular-nums">
                  Orçamento: €{cmp.budget}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center bg-zinc-50 dark:bg-[#18181B] p-3 rounded-xl border border-zinc-200/70 dark:border-zinc-800 tabular-nums">
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                    Alcance
                  </span>
                  <span className="font-extrabold text-zinc-800 dark:text-zinc-100 text-xs">
                    {(cmp.reach || 0).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                    Cliques
                  </span>
                  <span className="font-extrabold text-zinc-800 dark:text-zinc-100 text-xs">
                    {(cmp.clicks || 0).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase font-bold block">
                    Vendas
                  </span>
                  <span className="font-extrabold text-zinc-800 dark:text-zinc-100 text-xs">
                    {cmp.conversions || 0}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase font-bold block">ROI</span>
                  <span
                    className={`font-black text-xs ${
                      Number(roi) >= 0
                        ? 'text-[#047857] dark:text-[#10B981]'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {roi}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-[11px] text-zinc-400 font-mono tabular-nums">
                  {cmp.startDate} até {cmp.endDate}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenEditCampaign(cmp)}
                    className="text-[#047857] dark:text-[#10B981] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Editar Resultados</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestDeleteCampaign(cmp)}
                    className="text-zinc-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
