import React, { useState } from 'react';
import { Building2, Plus, Check, Trash2 } from 'lucide-react';
import { BusinessArea, CompanyProfile } from '../types';
import { computeCompanyProgress } from '../utils/progressEngine';
import { Badge, Button, Input, Modal, Select } from './ui';

interface CompanySwitcherModalProps {
  isOpen: boolean;
  companies: CompanyProfile[];
  activeCompanyId: string;
  onClose: () => void;
  onSwitchCompany: (companyId: string) => void;
  onCreateCompany: (name: string, area: BusinessArea, goToBuilder: boolean) => void;
  onRequestDeleteCompany: (company: CompanyProfile) => void;
  onKeepOnlyActiveCompany?: () => void;
}

const AREAS: BusinessArea[] = [
  'Tecnologia',
  'Restaurante',
  'Loja',
  'Serviços',
  'Educação',
  'Desporto',
  'Beleza',
  'Saúde',
  'Artesanato',
  'Outro',
];

export const CompanySwitcherModal: React.FC<CompanySwitcherModalProps> = ({
  isOpen,
  companies,
  activeCompanyId,
  onClose,
  onSwitchCompany,
  onCreateCompany,
  onRequestDeleteCompany,
  onKeepOnlyActiveCompany,
}) => {
  const [newName, setNewName] = useState('');
  const [newArea, setNewArea] = useState<BusinessArea>('Tecnologia');
  const [goToBuilder, setGoToBuilder] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [confirmKeepOne, setConfirmKeepOne] = useState(false);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateCompany(newName.trim(), newArea, goToBuilder);
    setNewName('');
    setShowCreateForm(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      labelledBy="company-switcher-title"
      headerLeft={
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 flex items-center justify-center shrink-0">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <h2
              id="company-switcher-title"
              className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Gerir Empresas ({companies.length})
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Cada empresa mantém os seus dados, calendário e finanças isolados.
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {companies.length > 1 && onKeepOnlyActiveCompany && (
          <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            {!confirmKeepOne ? (
              <>
                <p className="text-xs text-amber-900 dark:text-amber-200">
                  Tens <strong>{companies.length} empresas</strong> guardadas. Queres manter apenas a empresa ativa?
                </p>
                <button
                  type="button"
                  data-testid="btn-keep-only-active-company"
                  onClick={() => setConfirmKeepOne(true)}
                  className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Manter só 1 empresa
                </button>
              </>
            ) : (
              <>
                <p className="text-xs font-medium text-rose-800 dark:text-rose-200">
                  Remove as outras {companies.length - 1} empresas e mantém só a ativa?
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmKeepOne(false)}
                    className="px-2.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    data-testid="btn-confirm-keep-only-active"
                    onClick={() => {
                      setConfirmKeepOne(false);
                      onKeepOnlyActiveCompany();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Confirmar
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Lista de Empresas */}
        <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
          {companies.map((comp) => {
            const isActive = comp.id === activeCompanyId;
            const report = computeCompanyProgress(comp);
            return (
              <div
                key={comp.id}
                className={`p-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-emerald-50/60 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/35'
                    : 'bg-zinc-50/60 border-zinc-200 hover:border-zinc-300 dark:bg-[#18181B] dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSwitchCompany(comp.id);
                    onClose();
                  }}
                  className="flex-1 text-left min-w-0 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                      {comp.name.trim() || 'Nova Empresa (Sem nome)'}
                    </span>
                    {isActive && <Badge variant="accent">Ativa</Badge>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 tabular-nums">
                    <span>{comp.businessArea}</span>
                    <span aria-hidden="true">·</span>
                    <span>Progresso {report.overallProgress}%</span>
                    <span aria-hidden="true">·</span>
                    <span>{(comp.weeklyCalendar || []).length} blocos</span>
                  </div>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  {!isActive && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        onSwitchCompany(comp.id);
                        onClose();
                      }}
                    >
                      Abrir
                    </Button>
                  )}

                  {companies.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRequestDeleteCompany(comp)}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-zinc-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors cursor-pointer"
                      title="Eliminar empresa"
                      aria-label={`Eliminar ${comp.name.trim() || 'empresa'}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Criar Nova Empresa */}
        {showCreateForm ? (
          <form
            onSubmit={handleCreate}
            className="p-4 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 space-y-3.5"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
              Nova empresa (mantém as anteriores)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Nome da nova empresa (opcional)..."
                autoFocus
              />
              <Select
                value={newArea}
                onChange={(e) => setNewArea(e.target.value as BusinessArea)}
              >
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </Select>
            </div>

            <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={goToBuilder}
                onChange={(e) => setGoToBuilder(e.target.checked)}
                className="w-4 h-4 rounded accent-[#047857] dark:accent-[#10B981]"
              />
              <span>Abrir construtor de calendário após criar</span>
            </label>

            <div className="flex items-center justify-end gap-2 pt-1">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowCreateForm(false)}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                leftIcon={<Check className="w-3.5 h-3.5" />}
              >
                Criar Empresa
              </Button>
            </div>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setShowCreateForm(true)}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-[#18181B]/70 hover:bg-zinc-100 dark:hover:bg-[#1E1E22] text-zinc-700 dark:text-zinc-200 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Criar Nova Empresa</span>
          </button>
        )}
      </div>
    </Modal>
  );
};
