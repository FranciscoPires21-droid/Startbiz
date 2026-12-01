import React, { useState } from 'react';
import {
  Edit2,
  Check,
  MapPin,
  Calendar,
  Target,
  Plus,
  X,
  Trash2,
} from 'lucide-react';
import { BusinessArea, CompanyProfile } from '../../types';

interface ManagementEmpresaTabProps {
  profile: CompanyProfile;
  objectives: string[];
  onUpdateProfile: (updated: Partial<CompanyProfile>) => void;
}

export const ManagementEmpresaTab: React.FC<ManagementEmpresaTabProps> = ({
  profile,
  objectives,
  onUpdateProfile,
}) => {
  const [editingEmpresa, setEditingEmpresa] = useState(false);
  const [empresaForm, setEmpresaForm] = useState({
    name: profile.name || '',
    description: profile.description || '',
    businessArea: profile.businessArea || 'Tecnologia',
    location: profile.location || '',
    createdAt: profile.createdAt ? profile.createdAt.split('T')[0] : '2024-01-01',
  });
  const [newObjective, setNewObjective] = useState('');
  const [editingObjIdx, setEditingObjIdx] = useState<number | null>(null);
  const [editingObjText, setEditingObjText] = useState('');

  const handleSaveEmpresa = () => {
    onUpdateProfile({
      name: empresaForm.name,
      description: empresaForm.description,
      businessArea: empresaForm.businessArea as BusinessArea,
      location: empresaForm.location,
      createdAt: empresaForm.createdAt,
    });
    setEditingEmpresa(false);
  };

  const handleAddObjective = () => {
    if (!newObjective.trim()) return;
    onUpdateProfile({ companyObjectives: [...objectives, newObjective.trim()] });
    setNewObjective('');
  };

  const handleRemoveObjective = (index: number) => {
    onUpdateProfile({ companyObjectives: objectives.filter((_, i) => i !== index) });
  };

  const handleUpdateObjective = (index: number) => {
    if (!editingObjText.trim()) return;
    const updated = [...objectives];
    updated[index] = editingObjText.trim();
    onUpdateProfile({ companyObjectives: updated });
    setEditingObjIdx(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white dark:bg-[#111113] p-6 sm:p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-50">
              Perfil &amp; Dados Oficiais da Empresa
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Adicionar, editar e alterar os dados fundamentais do teu negócio.
            </p>
          </div>
          {!editingEmpresa ? (
            <button
              type="button"
              onClick={() => setEditingEmpresa(true)}
              className="px-4 py-2 bg-zinc-100 dark:bg-[#18181B] hover:border-[#047857] dark:hover:border-[#10B981] text-zinc-800 dark:text-zinc-100 font-bold text-xs rounded-xl flex items-center gap-1.5 border border-zinc-200 dark:border-zinc-700 transition-colors duration-150 cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
              <span>Editar Dados</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveEmpresa}
                className="px-4 py-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Guardar</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingEmpresa(false)}
                className="px-3 py-2 bg-zinc-100 dark:bg-[#18181B] hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 font-bold text-xs rounded-xl transition-colors duration-150 cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
              Nome Oficial da Empresa
            </label>
            {editingEmpresa ? (
              <input
                type="text"
                value={empresaForm.name}
                onChange={(e) => setEmpresaForm({ ...empresaForm, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] font-bold text-zinc-900 dark:text-zinc-100 text-sm focus:border-[#047857] dark:focus:border-[#10B981] outline-hidden"
              />
            ) : (
              <p className="text-lg font-black text-zinc-900 dark:text-zinc-50">
                {profile.name || 'Sem nome definido'}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
              Descrição do Negócio &amp; Propósito
            </label>
            {editingEmpresa ? (
              <textarea
                rows={3}
                value={empresaForm.description}
                onChange={(e) => setEmpresaForm({ ...empresaForm, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] font-medium text-zinc-900 dark:text-zinc-100 text-sm focus:border-[#047857] dark:focus:border-[#10B981] outline-hidden resize-none"
                placeholder="Descreve detalhadamente o que a empresa faz..."
              />
            ) : (
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed bg-zinc-50 dark:bg-[#18181B] p-4 rounded-xl border border-zinc-200/70 dark:border-zinc-800">
                {profile.description || profile.productService || 'Nenhuma descrição adicionada.'}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
                Setor de Atividade
              </label>
              {editingEmpresa ? (
                <select
                  value={empresaForm.businessArea}
                  onChange={(e) =>
                    setEmpresaForm({ ...empresaForm, businessArea: e.target.value as BusinessArea })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-xs font-bold text-zinc-900 dark:text-zinc-100"
                >
                  {[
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
                  ].map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="inline-block font-bold text-xs text-[#047857] dark:text-[#10B981]">
                  {profile.businessArea}
                </span>
              )}
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
                Localização / Sede
              </label>
              {editingEmpresa ? (
                <input
                  type="text"
                  value={empresaForm.location}
                  onChange={(e) => setEmpresaForm({ ...empresaForm, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-xs font-medium text-zinc-900 dark:text-zinc-100"
                />
              ) : (
                <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{profile.location || 'Não definida'}</span>
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-zinc-500 dark:text-zinc-400 block mb-1">
                Data de Criação
              </label>
              {editingEmpresa ? (
                <input
                  type="date"
                  value={empresaForm.createdAt}
                  onChange={(e) => setEmpresaForm({ ...empresaForm, createdAt: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-xs font-medium text-zinc-900 dark:text-zinc-100"
                />
              ) : (
                <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{profile.createdAt ? profile.createdAt.split('T')[0] : '2024-01-01'}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111113] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div>
          <h3 className="text-base font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <Target className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />
            <span>Objetivos da Empresa</span>
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Adiciona, edita ou remove os objetivos centrais.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newObjective}
            onChange={(e) => setNewObjective(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddObjective()}
            placeholder="Novo objetivo corporativo..."
            className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 text-xs font-medium outline-hidden focus:border-[#047857] dark:focus:border-[#10B981]"
          />
          <button
            type="button"
            onClick={handleAddObjective}
            className="p-2 bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] rounded-xl cursor-pointer"
            title="Adicionar Objetivo"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto">
          {objectives.map((obj, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200/80 dark:border-zinc-800 flex items-start justify-between gap-2"
            >
              {editingObjIdx === i ? (
                <div className="flex-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={editingObjText}
                    onChange={(e) => setEditingObjText(e.target.value)}
                    className="flex-1 px-2 py-1 text-xs border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 rounded-lg font-medium"
                    autoFocus
                  />
                  <button type="button" onClick={() => handleUpdateObjective(i)} className="text-[#047857] dark:text-[#10B981] p-1">
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setEditingObjIdx(null)} className="text-zinc-400 p-1">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-start gap-2 flex-1">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-[#047857] dark:text-[#10B981] text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 leading-snug">
                      {obj}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingObjIdx(i);
                        setEditingObjText(obj);
                      }}
                      className="p-1 text-zinc-400 hover:text-[#047857] dark:hover:text-[#10B981] cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveObjective(i)}
                      className="p-1 text-zinc-400 hover:text-rose-600 cursor-pointer"
                      title="Remover"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
