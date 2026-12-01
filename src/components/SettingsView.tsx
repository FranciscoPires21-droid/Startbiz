import React, { useRef, useState } from 'react';
import {
  Globe,
  Sun,
  Moon,
  Monitor,
  Smartphone,
  Check,
  Building2,
  Plus,
  Trash2,
  Download,
  Upload,
  ShieldCheck,
  BookOpen,
  AlertTriangle,
  ClipboardCopy,
  Sparkles,
  FileJson,
  Image as ImageIcon,
  LogIn,
  LogOut,
  User,
  UserPlus,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  AppLanguage,
  AppSettings,
  AuthUser,
  CompanyProfile,
  DeviceMode,
  ExperienceMode,
  ThemeMode,
} from '../types';
import { LANGUAGE_OPTIONS, t } from '../i18n/translations';
import { computeCompanyProgress } from '../utils/progressEngine';
import { ConfirmDialog } from './ConfirmDialog';
import { Button, Card } from './ui';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { formatAccountHandle } from '../utils/authClient';

interface ExportBackupResult {
  ok: boolean;
  filename: string;
  json: string;
  error?: string;
}

interface ExportBackupPngResult {
  ok: boolean;
  filename: string;
  dataUrl: string;
  pageCount: number;
  error?: string;
}

interface SettingsViewProps {
  settings: AppSettings;
  companies: CompanyProfile[];
  activeCompany: CompanyProfile;
  authUser?: AuthUser | null;
  onUpdateSettings: (updates: Partial<AppSettings>) => void;
  onSwitchCompany: (companyId: string) => void;
  onOpenCompanySwitcher: () => void;
  onDeleteCompany: (companyId: string) => void;
  onExportBackupPng: (
    company: CompanyProfile
  ) => Promise<ExportBackupPngResult> | ExportBackupPngResult;
  onExportCompanyJson: (company: CompanyProfile) => ExportBackupResult | void;
  onExportWorkspaceJson: () => ExportBackupResult | void;
  onImportBackupJson: (jsonText: string) => { ok: boolean; message: string };
  onOpenTutorial: () => void;
  onOpenAuth?: (mode: 'login' | 'register') => void;
  onLogout?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  companies,
  activeCompany,
  authUser,
  onUpdateSettings,
  onSwitchCompany,
  onOpenCompanySwitcher,
  onDeleteCompany,
  onExportBackupPng,
  onExportCompanyJson,
  onExportWorkspaceJson,
  onImportBackupJson,
  onOpenTutorial,
  onOpenAuth,
  onLogout,
}) => {
  const strings = t(settings.language);
  const isMobile = useIsMobileViewport(settings.deviceMode);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Secções minimizadas por defeito — expandir ao clicar na seta / Saiba mais
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const [pendingDeleteCompany, setPendingDeleteCompany] = useState<CompanyProfile | null>(
    null
  );
  const [importFeedback, setImportFeedback] = useState<{
    type: 'ok' | 'err';
    message: string;
  } | null>(null);
  const [lastBackupExport, setLastBackupExport] = useState<ExportBackupResult | null>(
    null
  );
  const [lastPngBackup, setLastPngBackup] = useState<ExportBackupPngResult | null>(
    null
  );
  const [isGeneratingPng, setIsGeneratingPng] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const handleRunPngExport = async () => {
    setIsGeneratingPng(true);
    try {
      const res = await onExportBackupPng(activeCompany);
      setLastPngBackup(res);
      setOpenSections((prev) => ({ ...prev, backup: true }));
    } finally {
      setIsGeneratingPng(false);
    }
  };

  const handleRunExport = (res: ExportBackupResult | void) => {
    if (res && res.json) {
      setLastBackupExport(res);
      setCopiedJson(false);
    }
  };

  const handleCopyBackupJson = async () => {
    if (!lastBackupExport?.json) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(lastBackupExport.json);
      } else {
        const el = document.createElement('textarea');
        el.value = lastBackupExport.json;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2600);
    } catch {
      setImportFeedback({
        type: 'err',
        message: 'Seleciona o texto JSON abaixo e copia manualmente.',
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportBackupJson(text);
      setImportFeedback({
        type: result.ok ? 'ok' : 'err',
        message: result.message,
      });
    };
    reader.onerror = () => {
      setImportFeedback({
        type: 'err',
        message: 'Não foi possível ler o ficheiro selecionado.',
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const activeLangName =
    LANGUAGE_OPTIONS.find((l) => l.code === settings.language)?.nativeName || 'Português';

  return (
    <div
      className={`w-full mx-auto px-4 py-6 space-y-4 overflow-x-hidden ${
        isMobile ? 'max-w-md pb-24' : 'max-w-4xl sm:px-6 lg:px-8 py-7'
      }`}
    >
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
            {strings.settingsTitle}
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Clica na seta de qualquer área para abrir as opções completas.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={onOpenTutorial}
          leftIcon={<BookOpen className="w-4 h-4 text-[#047857] dark:text-[#10B981]" />}
        >
          {strings.navTutorial}
        </Button>
      </div>

      {/* 1. CONTA & SESSÃO (Compacto) */}
      <Card padding="none">
        <div className="p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate">
                {authUser ? `Conta ativa: ${formatAccountHandle(authUser.username)}` : 'Conta & Sessão StartBiz'}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {authUser ? 'Sessão automática guardada' : 'Modo visitante'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {authUser ? (
              <>
                {onLogout && (
                  <Button
                    variant="destructive"
                    size="sm"
                    data-testid="btn-settings-logout"
                    onClick={onLogout}
                    leftIcon={<LogOut className="w-3.5 h-3.5" />}
                  >
                    Sair
                  </Button>
                )}
              </>
            ) : (
              onOpenAuth && (
                <>
                  <Button
                    variant="secondary"
                    size="sm"
                    data-testid="btn-settings-login"
                    onClick={() => onOpenAuth('login')}
                    leftIcon={<LogIn className="w-3.5 h-3.5" />}
                  >
                    Iniciar Sessão
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    data-testid="btn-settings-register"
                    onClick={() => onOpenAuth('register')}
                    leftIcon={<UserPlus className="w-3.5 h-3.5" />}
                  >
                    Criar Conta
                  </Button>
                </>
              )
            )}

            <button
              type="button"
              onClick={() => toggleSection('account')}
              aria-expanded={Boolean(openSections.account)}
              aria-label="Mais sobre conta"
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              {openSections.account ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {openSections.account && (
          <div className="px-4 pb-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/60 dark:bg-[#141417]">
            <p className="max-w-xl leading-relaxed">
              {authUser
                ? 'As tuas empresas, progresso e página atual ficam guardados automaticamente. Quando voltares a iniciar sessão, regressas exatamente onde estavas.'
                : 'Cria uma conta nova (começa no 0) ou inicia sessão apenas com nome de utilizador e palavra-passe.'}
            </p>
            {authUser && onOpenAuth && (
              <Button variant="secondary" size="sm" onClick={() => onOpenAuth('login')}>
                Trocar de Conta
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* 2. APARÊNCIA & FORMATO (Atalhos rápidos numa linha + detalhe recolhível) */}
      <Card padding="none">
        <div className="p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-[#18181B] text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              {settings.theme === 'dark' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                Tema, Formato e Experiência
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {settings.theme === 'dark' ? strings.themeDark : strings.themeLight} ·{' '}
                {settings.deviceMode === 'mobile' ? strings.mobile : strings.desktop} ·{' '}
                {settings.experienceMode === 'kids' ? 'Versão Kids' : 'Modo Normal'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleSection('appearance')}
            aria-expanded={Boolean(openSections.appearance)}
            className="min-h-[44px] sm:min-h-[34px] px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{openSections.appearance ? 'Minimizar' : 'Personalizar'}</span>
            {openSections.appearance ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {openSections.appearance && (
          <div className="px-4 pb-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-4 bg-zinc-50/50 dark:bg-[#141417]">
            {/* Tema */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block">
                {strings.themeLabel}
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: 'light', label: strings.themeLight, icon: Sun },
                    { id: 'dark', label: strings.themeDark, icon: Moon },
                  ] as { id: ThemeMode; label: string; icon: React.FC<{ className?: string }> }[]
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = settings.theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`btn-theme-${opt.id}`}
                      onClick={() => onUpdateSettings({ theme: opt.id })}
                      className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                          : 'bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Formato */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block">
                {strings.deviceLabel}
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: 'desktop', label: strings.desktop, icon: Monitor },
                    { id: 'mobile', label: strings.mobile, icon: Smartphone },
                  ] as { id: DeviceMode; label: string; icon: React.FC<{ className?: string }> }[]
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = settings.deviceMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`btn-settings-device-${opt.id}`}
                      onClick={() => onUpdateSettings({ deviceMode: opt.id })}
                      className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                          : 'bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Experiência */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Modo de Experiência</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(
                  [
                    { id: 'standard', label: 'Modo Normal', desc: 'Linguagem direta e profissional' },
                    { id: 'kids', label: 'Versão Kids', desc: 'Explicações passo a passo + exemplos' },
                  ] as { id: ExperienceMode; label: string; desc: string }[]
                ).map((opt) => {
                  const active = settings.experienceMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`btn-settings-experience-${opt.id}`}
                      onClick={() => onUpdateSettings({ experienceMode: opt.id })}
                      className={`min-h-[50px] px-3.5 py-2.5 rounded-lg border text-left cursor-pointer ${
                        active
                          ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                          : 'bg-white dark:bg-[#111113] text-zinc-800 dark:text-zinc-100 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      <span className="block text-xs font-bold">{opt.label}</span>
                      <span className="block text-[11px] opacity-80">{opt.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* 3. IDIOMA (Minimizado por defeito) */}
      <Card padding="none">
        <button
          type="button"
          onClick={() => toggleSection('language')}
          aria-expanded={Boolean(openSections.language)}
          className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-zinc-50/70 dark:hover:bg-[#141417] cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-[#18181B] text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {strings.languageLabel}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Atual: {activeLangName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            <span>{openSections.language ? 'Minimizar' : 'Alterar'}</span>
            {openSections.language ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.language && (
          <div className="px-4 pb-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-3 gap-2 bg-zinc-50/50 dark:bg-[#141417]">
            {LANGUAGE_OPTIONS.map((lang) => {
              const active = settings.language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  data-testid={`btn-lang-${lang.code}`}
                  onClick={() => onUpdateSettings({ language: lang.code as AppLanguage })}
                  className={`min-h-[40px] px-3 py-2 rounded-lg border text-left text-xs font-semibold flex items-center justify-between cursor-pointer ${
                    active
                      ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217]'
                      : 'bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <span className="truncate">{lang.nativeName}</span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </Card>

      {/* 4. AS TUAS EMPRESAS (Minimizado por defeito) */}
      <Card padding="none">
        <div className="p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-[#18181B] text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {strings.companiesLabel}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums truncate">
                Ativa: {activeCompany.name.trim() || 'Empresa sem nome'} · {companies.length}{' '}
                {companies.length === 1 ? 'guardada' : 'guardadas'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              onClick={onOpenCompanySwitcher}
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              {strings.newBusiness}
            </Button>
            <button
              type="button"
              onClick={() => toggleSection('companies')}
              aria-expanded={Boolean(openSections.companies)}
              className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{openSections.companies ? 'Minimizar' : 'Gerir'}</span>
              {openSections.companies ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {openSections.companies && (
          <div className="px-4 pb-4 pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-2 bg-zinc-50/50 dark:bg-[#141417]">
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-[#111113]">
              {companies.map((comp) => {
                const isActive = comp.id === activeCompany.id;
                const report = computeCompanyProgress(comp);
                const displayName = comp.name.trim() || 'Empresa sem nome';

                return (
                  <div
                    key={comp.id}
                    className={`p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      isActive ? 'bg-emerald-50/40 dark:bg-emerald-500/10' : ''
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate">
                          {displayName}
                        </span>
                        {isActive && (
                          <span className="text-[11px] font-semibold text-[#047857] dark:text-[#10B981]">
                            · Ativa
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {comp.businessArea} · {report.overallProgress}% progresso ·{' '}
                        {comp.weeklyCalendar?.length || 0} blocos
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {!isActive && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => onSwitchCompany(comp.id)}
                        >
                          Selecionar
                        </Button>
                      )}
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onExportCompanyJson(comp)}
                        leftIcon={<Download className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
                      >
                        JSON
                      </Button>
                      {companies.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteCompany(comp)}
                          aria-label={`Eliminar ${displayName}`}
                          className="p-2 rounded-lg border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Card>

      {/* 5. CÓPIAS DE SEGURANÇA (1-clique PNG + JSON avançado recolhido) */}
      <Card padding="none">
        <div className="p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {strings.backupLabel}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Dossier completo em PNG único ou restauro JSON.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              data-testid="btn-export-backup-png"
              disabled={isGeneratingPng}
              onClick={handleRunPngExport}
              leftIcon={<ImageIcon className="w-3.5 h-3.5" />}
            >
              {isGeneratingPng ? 'A gerar PNG...' : 'Exportar (.png)'}
            </Button>

            <button
              type="button"
              onClick={() => toggleSection('backup')}
              aria-expanded={Boolean(openSections.backup)}
              className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-xs font-semibold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{openSections.backup ? 'Minimizar' : 'Mais opções'}</span>
              {openSections.backup ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {openSections.backup && (
          <div className="px-4 pb-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-4 bg-zinc-50/50 dark:bg-[#141417]">
            {lastPngBackup && lastPngBackup.dataUrl && (
              <div
                data-testid="backup-png-result"
                className="rounded-xl border border-emerald-200 dark:border-emerald-500/40 bg-white dark:bg-[#111113] p-3.5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                    PNG gerado: <strong>{lastPngBackup.filename}</strong> ({lastPngBackup.pageCount} páginas)
                  </span>
                  <a
                    href={lastPngBackup.dataUrl}
                    download={lastPngBackup.filename}
                    data-testid="link-download-backup-png"
                    className="px-3 py-1.5 rounded-lg bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Guardar PNG</span>
                  </a>
                </div>
                <div className="max-h-60 overflow-y-auto rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#09090B] p-2">
                  <img
                    src={lastPngBackup.dataUrl}
                    alt={`Cópia de segurança PNG de ${activeCompany.name || 'empresa'}`}
                    className="w-full h-auto rounded"
                  />
                </div>
              </div>
            )}

            {importFeedback && (
              <div
                role="status"
                className={`p-3 rounded-lg border text-xs font-semibold flex items-center gap-2 ${
                  importFeedback.type === 'ok'
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
                }`}
              >
                {importFeedback.type === 'ok' ? (
                  <Check className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{importFeedback.message}</span>
              </div>
            )}

            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                Backup Técnico &amp; Restauro (.json)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <Button
                  variant="secondary"
                  size="sm"
                  data-testid="btn-export-company-json"
                  onClick={() => handleRunExport(onExportCompanyJson(activeCompany))}
                  leftIcon={<Download className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
                >
                  Exportar Empresa (.json)
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  data-testid="btn-export-workspace-json"
                  onClick={() => handleRunExport(onExportWorkspaceJson())}
                  leftIcon={<Download className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />}
                >
                  Exportar Tudo (.json)
                </Button>

                <Button
                  variant="primary"
                  size="sm"
                  data-testid="btn-import-backup-json"
                  onClick={() => fileInputRef.current?.click()}
                  leftIcon={<Upload className="w-3.5 h-3.5" />}
                >
                  Importar Backup (.json)
                </Button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>

            {lastBackupExport && (
              <div
                data-testid="backup-export-result"
                className="rounded-xl border border-emerald-200 dark:border-emerald-500/40 bg-white dark:bg-[#111113] p-3.5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                    <FileJson className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                    <span>{lastBackupExport.filename}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      data-testid="btn-copy-backup-json"
                      onClick={handleCopyBackupJson}
                      leftIcon={
                        copiedJson ? (
                          <Check className="w-3.5 h-3.5 text-[#10B981]" />
                        ) : (
                          <ClipboardCopy className="w-3.5 h-3.5" />
                        )
                      }
                    >
                      {copiedJson ? 'Copiado!' : 'Copiar JSON'}
                    </Button>
                    <a
                      href={`data:application/json;charset=utf-8,${encodeURIComponent(
                        lastBackupExport.json
                      )}`}
                      download={lastBackupExport.filename}
                      className="px-3 py-1.5 rounded-lg bg-[#047857] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Guardar</span>
                    </a>
                  </div>
                </div>
                <textarea
                  readOnly
                  value={lastBackupExport.json}
                  rows={3}
                  aria-label="Conteúdo do Backup JSON"
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] p-2.5 text-[11px] font-mono text-zinc-700 dark:text-zinc-200 focus:outline-none"
                />
              </div>
            )}
          </div>
        )}
      </Card>

      <ConfirmDialog
        isOpen={Boolean(pendingDeleteCompany)}
        title="Eliminar empresa"
        message={
          pendingDeleteCompany
            ? `Tens a certeza que queres eliminar "${pendingDeleteCompany.name || 'Empresa sem nome'}"? Todos os dados, vendas e calendário desta empresa serão removidos.`
            : ''
        }
        confirmLabel="Eliminar empresa"
        cancelLabel="Cancelar"
        destructive
        onConfirm={() => {
          if (pendingDeleteCompany) {
            onDeleteCompany(pendingDeleteCompany.id);
          }
          setPendingDeleteCompany(null);
        }}
        onCancel={() => setPendingDeleteCompany(null)}
      />
    </div>
  );
};
