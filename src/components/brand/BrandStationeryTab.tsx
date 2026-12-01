import React from 'react';
import { CompanyProfile } from '../../types';
import { DynamicIcon } from '../DynamicIcon';

interface BrandStationeryTabProps {
  profile: CompanyProfile;
  brandName: string;
  brandSlogan: string;
  brandIcon: string;
  currentPalette: string[];
}

export const BrandStationeryTab: React.FC<BrandStationeryTabProps> = ({
  profile,
  brandName,
  brandSlogan,
  brandIcon,
  currentPalette,
}) => {
  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <h2 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50">
          Materiais Comerciais &amp; Faturação Timbrada
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
          Pré-visualização de faturas e letreiro físico da tua empresa.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-[#111113] p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <DynamicIcon
                name={brandIcon}
                className="w-5 h-5 text-[#047857] dark:text-[#10B981]"
              />
              <span className="font-bold text-zinc-950 dark:text-zinc-50">
                {brandName}
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-zinc-400">
              FATURA FT 2026/001
            </span>
          </div>

          <div className="text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
            <p>
              <strong>NIF Emitente:</strong> 509 123 456
            </p>
            <p>
              <strong>Local:</strong> {profile.location || 'Portugal & Online'}
            </p>
          </div>

          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden text-xs tabular-nums">
            <div className="bg-zinc-100 dark:bg-[#18181B] p-2.5 font-bold text-zinc-700 dark:text-zinc-200 grid grid-cols-12">
              <span className="col-span-8">Descrição</span>
              <span className="col-span-2 text-center">Qtd</span>
              <span className="col-span-2 text-right">Total</span>
            </div>
            <div className="p-2.5 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-12 text-zinc-600 dark:text-zinc-300">
              <span className="col-span-8 truncate">
                {profile.productService || 'Produto / Serviço Principal'}
              </span>
              <span className="col-span-2 text-center">1</span>
              <span className="col-span-2 text-right">45,00 €</span>
            </div>
            <div className="bg-zinc-50 dark:bg-[#18181B] p-2.5 border-t border-zinc-200 dark:border-zinc-800 font-bold flex justify-between text-zinc-950 dark:text-zinc-50">
              <span>Total c/ IVA (23%):</span>
              <span>45,00 €</span>
            </div>
          </div>
        </div>

        <div className="bg-[#111113] text-white p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between min-h-[220px]">
          <div>
            <span className="text-[11px] uppercase font-bold text-zinc-400">
              Letreiro &amp; Fachada Noturna
            </span>
            <div className="mt-8 flex items-center justify-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: currentPalette[0] || '#047857' }}
              >
                <DynamicIcon name={brandIcon} className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                {brandName}
              </span>
            </div>
          </div>
          <p className="text-xs text-zinc-400 text-center mt-4">{brandSlogan}</p>
        </div>
      </div>
    </div>
  );
};
