import React, { Suspense, lazy, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  AccountSnapshot,
  AchievementId,
  ActivityCategory,
  AppSettings,
  AppView,
  BizStoreBrandPreset,
  BizStoreItem,
  BrandIdentity,
  BusinessArea,
  BusinessGoal,
  BusinessKidsProgress,
  CalendarSettings,
  CalendarTargetView,
  CompanyNote,
  CompanyProfile,
  DeviceMode,
  ExperienceMode,
  FinancialData,
  FinancialTransaction,
  SaleRecord,
  ScheduledCalendarBlock,
  WorkspaceState,
} from './types';
import {
  DEFAULT_APP_SETTINGS,
  createFreshProfile,
  loadAppSettings,
  sanitizeAppSettings,
  saveAppSettings,
} from './utils/storage';
import {
  appendActivity,
  createFreshWorkspaceState,
  normalizeWorkspaceState,
  workspaceRepository,
} from './utils/workspaceRepository';
import {
  ACHIEVEMENT_DEFINITIONS,
  computeCompanyProgress,
  evaluateAchievements,
} from './utils/progressEngine';
import type { ExportCompanyBackupPngResult } from './utils/backupPngExporter';
import { CALENDAR_TASK_BLOCKS, ESSENTIAL_TASK_IDS } from './data/calendarTasks';
import { t } from './i18n/translations';
import { AuthMode } from './components/AuthModal';
import { LandingPage } from './components/LandingPage';
import { ToastBanner, WorkspaceViewSkeleton } from './components/ui';
import { useToast } from './hooks/useToast';
import { useAuthSync } from './hooks/useAuthSync';
import { useIsMobileViewport } from './hooks/useIsMobileViewport';
import type { WorkspaceViewId } from './components/WorkspaceShell';
import { CompanyArchetype } from './data/companyOptions';
import { AREA_TEMPLATES } from './data/brandTemplates';
import {
  buildCompanyFromInstantPreview,
  InstantCompanyPreview,
} from './utils/instantStarter';
import { formatAccountHandle } from './utils/authClient';

const WorkspaceShell = lazy(() =>
  import('./components/WorkspaceShell').then((m) => ({
    default: m.WorkspaceShell,
  }))
);
const AuthModal = lazy(() =>
  import('./components/AuthModal').then((m) => ({ default: m.AuthModal }))
);
const ConfirmDialog = lazy(() =>
  import('./components/ConfirmDialog').then((m) => ({
    default: m.ConfirmDialog,
  }))
);

const CalendarBuilderView = lazy(() =>
  import('./components/CalendarBuilderView').then((m) => ({
    default: m.CalendarBuilderView,
  }))
);
const HomeMenuView = lazy(() =>
  import('./components/HomeMenuView').then((m) => ({ default: m.HomeMenuView }))
);
const ProgressAndGoalsView = lazy(() =>
  import('./components/ProgressAndGoalsView').then((m) => ({
    default: m.ProgressAndGoalsView,
  }))
);
const ActivityHistoryView = lazy(() =>
  import('./components/ActivityHistoryView').then((m) => ({
    default: m.ActivityHistoryView,
  }))
);
const TutorialView = lazy(() =>
  import('./components/TutorialView').then((m) => ({ default: m.TutorialView }))
);
const EducationalTipsView = lazy(() =>
  import('./components/EducationalTipsView').then((m) => ({
    default: m.EducationalTipsView,
  }))
);
const SettingsView = lazy(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView }))
);
const IdeaStepView = lazy(() =>
  import('./components/IdeaStepView').then((m) => ({ default: m.IdeaStepView }))
);
const ClientStepView = lazy(() =>
  import('./components/ClientStepView').then((m) => ({
    default: m.ClientStepView,
  }))
);
const BrandIdentityTool = lazy(() =>
  import('./components/BrandIdentityTool').then((m) => ({
    default: m.BrandIdentityTool,
  }))
);
const FinancialCalculator = lazy(() =>
  import('./components/FinancialCalculator').then((m) => ({
    default: m.FinancialCalculator,
  }))
);
const MarketingHub = lazy(() =>
  import('./components/MarketingHub').then((m) => ({ default: m.MarketingHub }))
);
const CompanyAuditSession = lazy(() =>
  import('./components/CompanyAuditSession').then((m) => ({
    default: m.CompanyAuditSession,
  }))
);
const BusinessPlanView = lazy(() =>
  import('./components/BusinessPlanView').then((m) => ({
    default: m.BusinessPlanView,
  }))
);
const PresentationPreparationView = lazy(() =>
  import('./components/PresentationPreparationView').then((m) => ({
    default: m.PresentationPreparationView,
  }))
);
const BusinessManagementHub = lazy(() =>
  import('./components/BusinessManagementHub').then((m) => ({
    default: m.BusinessManagementHub,
  }))
);
const CompanySwitcherModal = lazy(() =>
  import('./components/CompanySwitcherModal').then((m) => ({
    default: m.CompanySwitcherModal,
  }))
);
const BusinessKidsAcademyView = lazy(() =>
  import('./components/academy/BusinessKidsAcademyView').then((m) => ({
    default: m.BusinessKidsAcademyView,
  }))
);
const BizStoreView = lazy(() =>
  import('./components/BizStoreView').then((m) => ({
    default: m.BizStoreView,
  }))
);

function ViewLoadingFallback() {
  return <WorkspaceViewSkeleton />;
}

function triggerJsonDownload(filename: string, content: string): { ok: boolean; error?: string } {
  try {
    const link = document.createElement('a');
    link.download = filename;
    link.rel = 'noopener';
    link.style.display = 'none';

    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      link.href = url;
      document.body.appendChild(link);
      link.click();
      window.setTimeout(() => {
        if (link.parentNode) {
          link.parentNode.removeChild(link);
        }
        URL.revokeObjectURL(url);
      }, 15000);
      return { ok: true };
    }

    link.href = `data:application/json;charset=utf-8,${encodeURIComponent(content)}`;
    document.body.appendChild(link);
    link.click();
    window.setTimeout(() => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    }, 1000);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao descarregar ficheiro JSON.',
    };
  }
}

const VALID_APP_VIEWS = new Set<string>([
  'intro',
  'calendar_builder',
  'home',
  'store',
  'academy',
  'progress',
  'history',
  'tutorial',
  'tips',
  'settings',
  'idea',
  'client',
  'brand',
  'finances',
  'produtos',
  'marketing',
  'equipa',
  'test',
  'plan',
  'presentation',
]);

function isValidAppView(val: unknown): val is AppView {
  return typeof val === 'string' && VALID_APP_VIEWS.has(val);
}

function isUntouchedBlankCompany(company: CompanyProfile | undefined): boolean {
  if (!company) return false;
  return (
    !company.name?.trim() &&
    !company.productService?.trim() &&
    !company.isCalendarCompleted &&
    (company.weeklyCalendar?.length || 0) === 0 &&
    (company.products?.length || 0) === 0 &&
    (company.sales?.length || 0) === 0 &&
    (company.transactions?.length || 0) === 0 &&
    (company.clients?.length || 0) === 0 &&
    (company.campaigns?.length || 0) === 0 &&
    (company.team?.length || 0) === 0 &&
    (company.goals?.length || 0) === 0 &&
    (company.tasks?.length || 0) === 0 &&
    (company.notes?.length || 0) === 0
  );
}

function normalizeInitialSingleCompany(state: WorkspaceState): WorkspaceState {
  if (state.companies.length <= 1) return state;
  const nonBlank = state.companies.filter((c) => !isUntouchedBlankCompany(c));
  const companies = nonBlank.length > 0 ? nonBlank : [state.companies[0]];
  if (companies.length === state.companies.length) return state;
  const activeExists = companies.some((c) => c.id === state.activeCompanyId);
  const nextState: WorkspaceState = {
    ...state,
    activeCompanyId: activeExists ? state.activeCompanyId : companies[0].id,
    companies,
  };
  workspaceRepository.saveWorkspace(nextState);
  return nextState;
}

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthMode>('login');
  const [workspace, setWorkspace] = useState<WorkspaceState>(() =>
    normalizeInitialSingleCompany(workspaceRepository.loadWorkspace())
  );
  const [settings, setSettings] = useState<AppSettings>(loadAppSettings);
  const [currentView, setCurrentView] = useState<AppView>('intro');
  const [isEditingCalendar, setIsEditingCalendar] = useState<boolean>(false);
  const [autoOpenCalendarGenerator, setAutoOpenCalendarGenerator] =
    useState<boolean>(false);
  const [isCompanySwitcherOpen, setIsCompanySwitcherOpen] = useState<boolean>(false);
  const [pendingDeleteCompany, setPendingDeleteCompany] =
    useState<CompanyProfile | null>(null);

  const { toast, showToast, dismissToast } = useToast();
  const seenAchievementsRef = useRef<Record<string, Set<string>>>({});

  const accountSnapshot = useMemo<AccountSnapshot>(
    () => ({
      workspace,
      settings,
      lastView: currentView,
      isEditingCalendar,
    }),
    [workspace, settings, currentView, isEditingCalendar]
  );

  const handleSyncError = useCallback(
    (message: string, unauthorized: boolean, retry: () => void) => {
      if (unauthorized) {
        showToast(
          'Sessão expirada',
          'Inicia sessão novamente para continuar a guardar na tua conta.',
          'err',
          {
            label: 'Iniciar Sessão',
            onAction: () => {
              setAuthModalMode('login');
              setAuthModalOpen(true);
            },
          }
        );
      } else {
        showToast(
          'Falha ao sincronizar conta',
          message,
          'err',
          {
            label: 'Tentar guardar novamente',
            onAction: retry,
          }
        );
      }
    },
    [showToast]
  );

  const { authSession, register, login, logout } = useAuthSync({
    snapshot: accountSnapshot,
    onSyncError: handleSyncError,
  });

  const activeProfile =
    workspace.companies.find((c) => c.id === workspace.activeCompanyId) ||
    workspace.companies[0];

  const strings = t(settings.language);
  const isMobile = useIsMobileViewport(settings.deviceMode);

  // Isolar localStorage de visitante quando uma conta está autenticada
  useEffect(() => {
    workspaceRepository.setLocalPersistenceEnabled(!authSession);
  }, [authSession]);

  // Guardar definições e aplicar classe dark (azul escuro + branco)
  useEffect(() => {
    if (!authSession) {
      saveAppSettings(settings);
    }
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings, authSession]);

  // Mostrar erros de persistência (ex.: quota do localStorage excedida)
  useEffect(() => {
    const saveError = workspaceRepository.getLastSaveError();
    if (saveError) {
      showToast('Erro ao guardar dados', saveError, 'err');
      workspaceRepository.clearLastSaveError();
    }
  }, [workspace, showToast]);

  // Detetar conquistas desbloqueadas durante a sessão sem side-effects dentro de setWorkspace
  useEffect(() => {
    if (!activeProfile) return;
    const unlockedKeys = Object.keys(activeProfile.unlockedAchievements || {});
    const seen = seenAchievementsRef.current[activeProfile.id];
    if (!seen) {
      seenAchievementsRef.current[activeProfile.id] = new Set(unlockedKeys);
      return;
    }

    const newlyUnlockedId = unlockedKeys.find((id) => !seen.has(id));
    unlockedKeys.forEach((id) => seen.add(id));

    if (newlyUnlockedId) {
      const def = ACHIEVEMENT_DEFINITIONS.find((a) => a.id === newlyUnlockedId);
      if (def) {
        showToast(
          `Conquista Desbloqueada: ${def.title} (+${def.coinReward} BizCoins)`,
          def.description,
          'achievement'
        );
      }
    }
  }, [activeProfile, showToast]);

  const applyProfileUpdate = (
    updater: (prev: CompanyProfile) => CompanyProfile,
    activity?: { category: ActivityCategory; title: string; detail?: string }
  ) => {
    setWorkspace((prev) => {
      let coinsEarned = 0;

      const updatedCompanies = prev.companies.map((company) => {
        if (company.id !== prev.activeCompanyId) return company;
        const updated = updater(company);
        const withActivity = activity
          ? appendActivity(updated, activity.category, activity.title, activity.detail)
          : updated;
        const report = computeCompanyProgress(withActivity);
        const evaluated = evaluateAchievements(withActivity, report);

        const nextRewardedAchievements: Partial<Record<AchievementId, boolean>> = {
          ...(withActivity.rewardedAchievements || {}),
        };
        for (const def of ACHIEVEMENT_DEFINITIONS) {
          if (evaluated.unlockedMap[def.id] && !nextRewardedAchievements[def.id]) {
            nextRewardedAchievements[def.id] = true;
            coinsEarned += def.coinReward;
          }
        }

        let nextCalendarSetupRewarded = Boolean(withActivity.calendarSetupRewarded);
        const blocks = withActivity.weeklyCalendar || [];
        const hasAllEssentials =
          Boolean(withActivity.isCalendarCompleted) &&
          ESSENTIAL_TASK_IDS.every((id) => blocks.some((b) => b.taskTypeId === id));
        if (hasAllEssentials && !nextCalendarSetupRewarded) {
          nextCalendarSetupRewarded = true;
          coinsEarned += 40;
        }

        const rewardedSet = new Set(withActivity.rewardedCalendarBlockIds || []);
        const nextRewardedBlockIds = [...rewardedSet];
        for (const blk of blocks) {
          if (blk.completed && !rewardedSet.has(blk.instanceId)) {
            rewardedSet.add(blk.instanceId);
            nextRewardedBlockIds.push(blk.instanceId);
            coinsEarned += 10;
          }
        }

        return {
          ...withActivity,
          updatedAt: new Date().toISOString(),
          unlockedAchievements: evaluated.unlockedMap,
          rewardedAchievements: nextRewardedAchievements,
          rewardedCalendarBlockIds: nextRewardedBlockIds,
          calendarSetupRewarded: nextCalendarSetupRewarded,
        };
      });

      const nextState: WorkspaceState = {
        ...prev,
        companies: updatedCompanies,
        bizCoins:
          coinsEarned > 0 ? (prev.bizCoins || 0) + coinsEarned : prev.bizCoins || 0,
      };
      workspaceRepository.saveWorkspace(nextState);
      return nextState;
    });
  };

  const handleUpdateSettings = (updates: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const handleSelectDeviceMode = (deviceMode: DeviceMode) => {
    handleUpdateSettings({ deviceMode });
  };

  const handleSelectExperienceMode = (experienceMode: ExperienceMode) => {
    handleUpdateSettings({ experienceMode });
  };

  const handleOpenAuthModal = (mode: AuthMode) => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleRegisterAccount = async (
    username: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const freshWorkspace = createFreshWorkspaceState();
    const initialSettings: AppSettings = {
      ...DEFAULT_APP_SETTINGS,
      language: settings.language,
      deviceMode: settings.deviceMode,
      experienceMode: settings.experienceMode,
      theme: 'light',
    };
    const initialSnapshot: AccountSnapshot = {
      workspace: freshWorkspace,
      settings: initialSettings,
      lastView: 'calendar_builder',
      isEditingCalendar: false,
    };

    workspaceRepository.setLocalPersistenceEnabled(false);
    const res = await register(username, password, initialSnapshot);
    if (!res.ok) {
      workspaceRepository.setLocalPersistenceEnabled(!authSession);
      return { ok: false, error: res.error };
    }

    seenAchievementsRef.current = {};
    setWorkspace(freshWorkspace);
    setSettings(initialSettings);
    setIsEditingCalendar(false);
    setCurrentView('calendar_builder');
    setAuthModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      `Conta criada: ${formatAccountHandle(res.user.username)}`,
      'Tudo pronto a partir do 0. Configura o teu calendário para começar.',
      'ok'
    );
    return { ok: true };
  };

  const handleLoginAccount = async (
    username: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    workspaceRepository.setLocalPersistenceEnabled(false);
    const res = await login(username, password);
    if (!res.ok) {
      workspaceRepository.setLocalPersistenceEnabled(!authSession);
      return { ok: false, error: res.error };
    }

    seenAchievementsRef.current = {};

    const saved = res.state;
    const restoredWorkspace = normalizeInitialSingleCompany(
      normalizeWorkspaceState(saved?.workspace)
    );
    const restoredSettings = sanitizeAppSettings(saved?.settings);
    const restoredCompany =
      restoredWorkspace.companies.find(
        (c) => c.id === restoredWorkspace.activeCompanyId
      ) || restoredWorkspace.companies[0];

    let targetView: AppView =
      saved && isValidAppView(saved.lastView)
        ? saved.lastView
        : restoredCompany?.isCalendarCompleted
        ? 'home'
        : 'calendar_builder';

    if (targetView === 'intro') {
      targetView = restoredCompany?.isCalendarCompleted
        ? 'home'
        : 'calendar_builder';
    }

    setWorkspace(restoredWorkspace);
    setSettings(restoredSettings);
    setIsEditingCalendar(Boolean(saved?.isEditingCalendar));
    setCurrentView(targetView);
    setAuthModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      `Sessão iniciada: ${formatAccountHandle(res.user.username)}`,
      'Regressaste exatamente onde estavas.',
      'ok'
    );
    return { ok: true };
  };

  const handleLogoutAccount = async () => {
    await logout();
    workspaceRepository.setLocalPersistenceEnabled(true);
    seenAchievementsRef.current = {};
    setWorkspace(workspaceRepository.loadWorkspace());
    setSettings(loadAppSettings());
    setIsEditingCalendar(false);
    setCurrentView('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      'Sessão terminada',
      'O teu progresso ficou guardado na tua conta.',
      'ok'
    );
  };

  const handleStartNewBusiness = (modeOverride?: ExperienceMode) => {
    if (modeOverride) {
      handleUpdateSettings({ experienceMode: modeOverride });
    }
    setWorkspace((prev) => {
      if (prev.companies.length === 0) {
        const { nextState } = workspaceRepository.createCompany(prev);
        return nextState;
      }
      if (prev.companies.every(isUntouchedBlankCompany)) {
        const single = prev.companies[0];
        if (prev.companies.length === 1 && prev.activeCompanyId === single.id) {
          return prev;
        }
        const nextState: WorkspaceState = {
          ...prev,
          activeCompanyId: single.id,
          companies: [single],
        };
        workspaceRepository.saveWorkspace(nextState);
        return nextState;
      }
      const existingBlank = prev.companies.find(isUntouchedBlankCompany);
      if (existingBlank) {
        return workspaceRepository.switchCompany(prev, existingBlank.id);
      }
      return prev;
    });
    const allBlank = workspace.companies.every(isUntouchedBlankCompany);
    const existingBlank = workspace.companies.find(isUntouchedBlankCompany);
    const targetCompany = allBlank
      ? workspace.companies[0]
      : existingBlank ||
        workspace.companies.find((c) => c.id === workspace.activeCompanyId) ||
        workspace.companies[0];
    setIsEditingCalendar(false);
    setCurrentView(
      targetCompany?.isCalendarCompleted ? 'home' : 'calendar_builder'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchInstantCompany = (
    preview: InstantCompanyPreview,
    targetView: 'home' | 'brand' = 'home'
  ) => {
    const newCompany = buildCompanyFromInstantPreview(preview);
    setWorkspace((prev) => {
      const configuredCompanies = prev.companies.filter(
        (c) => !isUntouchedBlankCompany(c)
      );

      const companies =
        configuredCompanies.length === 0
          ? [newCompany]
          : [newCompany, ...configuredCompanies];

      const nextState: WorkspaceState = {
        ...prev,
        activeCompanyId: newCompany.id,
        companies,
        bizCoins: (prev.bizCoins || 0) + 25,
      };
      workspaceRepository.saveWorkspace(nextState);
      return nextState;
    });

    setIsEditingCalendar(false);
    setCurrentView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      `Empresa pronta: ${preview.companyName} (+25 BizCoins)`,
      'Identidade, calendário semanal e finanças pré-configurados em 30s.',
      'achievement'
    );
  };

  const continuableCompany =
    activeProfile.isCalendarCompleted &&
    (activeProfile.weeklyCalendar?.length || 0) > 0
      ? activeProfile
      : workspace.companies.find(
          (c) => c.isCalendarCompleted && (c.weeklyCalendar?.length || 0) > 0
        ) || activeProfile;

  const handleContinueSavedBusiness = () => {
    if (continuableCompany.id !== workspace.activeCompanyId) {
      setWorkspace((prev) =>
        workspaceRepository.switchCompany(prev, continuableCompany.id)
      );
    }
    setIsEditingCalendar(false);
    setCurrentView(
      continuableCompany.isCalendarCompleted ? 'home' : 'calendar_builder'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmCalendar = (
    blocks: ScheduledCalendarBlock[],
    calendarSettings: CalendarSettings
  ) => {
    const willEarnSetupCoins =
      !activeProfile.calendarSetupRewarded &&
      ESSENTIAL_TASK_IDS.every((id) => blocks.some((b) => b.taskTypeId === id));

    applyProfileUpdate(
      (prev) => ({
        ...prev,
        weeklyCalendar: blocks,
        calendarSettings,
        isCalendarCompleted: true,
      }),
      {
        category: 'calendario',
        title: isEditingCalendar
          ? 'Calendário semanal atualizado'
          : 'Calendário semanal configurado',
        detail: `${blocks.length} blocos agendados (${calendarSettings.startHour}:00 - ${calendarSettings.endHour}:00).`,
      }
    );

    if (willEarnSetupCoins) {
      showToast(
        'Calendário configurado (+40 BizCoins)',
        'Usa os teus BizCoins na Loja StartBiz ou ganha mais ao concluir tarefas.',
        'achievement'
      );
    }

    setIsEditingCalendar(false);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCalendarBlocks = (
    blocks: ScheduledCalendarBlock[],
    calendarSettings?: CalendarSettings,
    logSummary?: string
  ) => {
    const rewardedSet = new Set(activeProfile.rewardedCalendarBlockIds || []);
    const newlyCompletedCount = blocks.filter(
      (b) => b.completed && !rewardedSet.has(b.instanceId)
    ).length;

    applyProfileUpdate(
      (prev) => ({
        ...prev,
        weeklyCalendar: blocks,
        calendarSettings: calendarSettings || prev.calendarSettings,
        isCalendarCompleted: blocks.length > 0 ? true : prev.isCalendarCompleted,
      }),
      logSummary
        ? {
            category: 'calendario',
            title: logSummary,
          }
        : undefined
    );

    if (newlyCompletedCount > 0) {
      showToast(
        `+${newlyCompletedCount * 10} BizCoins ganhos!`,
        newlyCompletedCount === 1
          ? 'Tarefa do calendário concluída.'
          : `${newlyCompletedCount} tarefas concluídas no calendário.`,
        'achievement'
      );
    }
  };

  const handleOpenCalendarTask = (targetView: CalendarTargetView) => {
    setCurrentView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (updatedFields: Partial<CompanyProfile>) => {
    let activity: { category: ActivityCategory; title: string; detail?: string } | undefined;

    if (
      typeof updatedFields.name === 'string' &&
      updatedFields.name.trim() &&
      updatedFields.name.trim() !== activeProfile.name.trim()
    ) {
      activity = {
        category: 'empresa',
        title: `Nome definido: ${updatedFields.name.trim()}`,
      };
    } else if (
      updatedFields.products &&
      updatedFields.products.length !== (activeProfile.products?.length || 0)
    ) {
      activity = {
        category: 'produtos',
        title: 'Catálogo & stock atualizados',
        detail: `${updatedFields.products.length} itens no catálogo.`,
      };
    } else if (
      updatedFields.clients &&
      updatedFields.clients.length !== (activeProfile.clients?.length || 0)
    ) {
      activity = {
        category: 'clientes',
        title: 'Base de clientes atualizada',
        detail: `${updatedFields.clients.length} clientes registados.`,
      };
    } else if (
      updatedFields.team &&
      updatedFields.team.length !== (activeProfile.team?.length || 0)
    ) {
      activity = {
        category: 'equipa',
        title: 'Equipa atualizada',
        detail: `${updatedFields.team.length} membros na equipa.`,
      };
    } else if (
      updatedFields.campaigns &&
      updatedFields.campaigns.length !== (activeProfile.campaigns?.length || 0)
    ) {
      activity = {
        category: 'marketing',
        title: 'Campanhas de marketing atualizadas',
        detail: `${updatedFields.campaigns.length} campanhas registadas.`,
      };
    } else if (
      updatedFields.goals &&
      updatedFields.goals.length !== (activeProfile.goals?.length || 0)
    ) {
      activity = {
        category: 'objetivos',
        title: 'Objetivos atualizados',
      };
    }

    applyProfileUpdate(
      (prev) => ({
        ...prev,
        ...updatedFields,
      }),
      activity
    );
  };

  const handleUpdateBrand = (brandUpdates: Partial<BrandIdentity>) => {
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        brand: {
          ...prev.brand,
          ...brandUpdates,
        },
        checklist: {
          ...prev.checklist,
          identity: true,
        },
      }),
      {
        category: 'marca',
        title: 'Identidade visual da marca atualizada',
      }
    );
  };

  const handleUpdateName = (name: string) => {
    applyProfileUpdate((prev) => ({
      ...prev,
      name,
    }));
  };

  const handleUpdateSlogan = (slogan: string) => {
    applyProfileUpdate((prev) => ({
      ...prev,
      brand: {
        ...prev.brand,
        slogan,
      },
      checklist: {
        ...prev.checklist,
        identity: true,
      },
    }));
  };

  const handleUpdateFinancials = (financialUpdates: Partial<FinancialData>) => {
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        financials: {
          ...prev.financials,
          ...financialUpdates,
        },
        checklist: {
          ...prev.checklist,
          finances: true,
        },
      }),
      {
        category: 'financas',
        title: 'Simulador financeiro atualizado',
      }
    );
  };

  const handleRecordSale = (saleData: {
    productId: string;
    quantity: number;
    clientId?: string;
    notes?: string;
  }): { ok: boolean; error?: string } => {
    const products = activeProfile.products || [];
    const product = products.find((p) => p.id === saleData.productId);
    const qty = Math.max(1, Math.floor(saleData.quantity || 1));

    if (!product) {
      return { ok: false, error: 'Seleciona um produto ou serviço válido.' };
    }

    if (product.type === 'Produto' && product.stock < qty) {
      return {
        ok: false,
        error: `Stock insuficiente para "${product.name}" (${product.stock} disponível).`,
      };
    }

    const totalAmount = Number((product.price * qty).toFixed(2));
    const profitAmount = Number(((product.price - product.unitCost) * qty).toFixed(2));
    const todayIso = new Date().toISOString().split('T')[0];
    const clients = activeProfile.clients || [];
    const linkedClient = saleData.clientId
      ? clients.find((c) => c.id === saleData.clientId)
      : undefined;

    const newSale: SaleRecord = {
      id: `sale-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      productId: product.id,
      productName: product.name,
      clientId: linkedClient?.id,
      clientName: linkedClient?.name,
      quantity: qty,
      unitPrice: product.price,
      unitCost: product.unitCost,
      totalAmount,
      profitAmount,
      date: todayIso,
      notes: saleData.notes?.trim() || undefined,
    };

    const newTx: FinancialTransaction = {
      id: `tx-sale-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type: 'receita',
      description: `Venda: ${qty}x ${product.name}${linkedClient ? ` (${linkedClient.name})` : ''}`,
      amount: totalAmount,
      category: 'Vendas',
      date: todayIso,
      linkedProductId: product.id,
      linkedClientId: linkedClient?.id,
    };

    applyProfileUpdate(
      (prev) => ({
        ...prev,
        products: (prev.products || []).map((item) =>
          item.id === product.id && item.type === 'Produto'
            ? { ...item, stock: Math.max(0, item.stock - qty) }
            : item
        ),
        clients: linkedClient
          ? (prev.clients || []).map((c) =>
              c.id === linkedClient.id
                ? { ...c, totalSpent: Number(((c.totalSpent || 0) + totalAmount).toFixed(2)) }
                : c
            )
          : prev.clients,
        sales: [newSale, ...(prev.sales || [])],
        transactions: [newTx, ...(prev.transactions || [])],
        checklist: {
          ...prev.checklist,
          finances: true,
        },
      }),
      {
        category: 'vendas',
        title: `Venda registada: ${qty}x ${product.name}`,
        detail: `+${totalAmount.toLocaleString('pt-PT')}€ (Lucro: ${profitAmount.toLocaleString('pt-PT')}€)${
          linkedClient ? ` · Cliente: ${linkedClient.name}` : ''
        }`,
      }
    );

    showToast(
      `Venda registada (+${totalAmount.toLocaleString('pt-PT')}€)`,
      product.type === 'Produto'
        ? `Stock de "${product.name}" atualizado.`
        : `Receita adicionada às finanças.`,
      'ok'
    );

    return { ok: true };
  };

  const handleAddTransaction = (tx: Omit<FinancialTransaction, 'id'>) => {
    const newTx: FinancialTransaction = {
      ...tx,
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    };
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        transactions: [newTx, ...(prev.transactions || [])],
        checklist: {
          ...prev.checklist,
          finances: true,
        },
      }),
      {
        category: 'financas',
        title: `${tx.type === 'receita' ? 'Receita' : 'Despesa'}: ${tx.description}`,
        detail: `${tx.amount.toLocaleString('pt-PT')}€ · ${tx.category}`,
      }
    );
  };

  const handleDeleteTransaction = (txId: string) => {
    const target = (activeProfile.transactions || []).find((t) => t.id === txId);
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        transactions: (prev.transactions || []).filter((t) => t.id !== txId),
      }),
      target
        ? {
            category: 'financas',
            title: `Movimento removido: ${target.description}`,
          }
        : undefined
    );
  };

  const handleUpdateGoals = (goals: BusinessGoal[], logMessage: string) => {
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        goals,
        checklist: {
          ...prev.checklist,
          objectives: goals.length > 0,
        },
      }),
      {
        category: 'objetivos',
        title: logMessage,
      }
    );
  };

  const handleUpdateAcademyProgress = (
    nextAcademyProgress: BusinessKidsProgress,
    activityLog?: { title: string; detail?: string }
  ) => {
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        businessKidsAcademy: nextAcademyProgress,
      }),
      activityLog
        ? {
            category: 'academia',
            title: activityLog.title,
            detail: activityLog.detail,
          }
        : undefined
    );
  };

  const handleSelectArchetype = (arch: CompanyArchetype) => {
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        name: arch.name,
        businessArea: arch.businessArea,
        productService: arch.productService,
        targetAudience: arch.targetAudience,
        problemSolved: arch.problemSolved,
        location: arch.location,
        financials: {
          ...prev.financials,
          averagePrice: arch.averagePrice,
          expectedClients: arch.expectedClients,
          initialInvestment: arch.initialInvestment,
          fixedCosts: arch.fixedCosts,
          monthlySalesTarget: arch.monthlySalesTarget,
        },
        brand: {
          ...prev.brand,
          businessType: arch.businessArea,
          logoIcon: AREA_TEMPLATES[arch.businessArea]?.suggestedIcon || 'Building2',
        },
        checklist: {
          ...prev.checklist,
          idea: true,
          product: true,
          targetAudience: true,
        },
      }),
      {
        category: 'empresa',
        title: `Modelo aplicado: ${arch.name}`,
        detail: `${arch.businessArea} · ${arch.productService}`,
      }
    );
  };

  const handleSwitchCompany = (companyId: string) => {
    setWorkspace((prev) => workspaceRepository.switchCompany(prev, companyId));
    setIsCompanySwitcherOpen(false);
    if (currentView !== 'home' && currentView !== 'progress' && currentView !== 'history' && currentView !== 'settings') {
      setCurrentView('home');
    }
    const target = workspace.companies.find((c) => c.id === companyId);
    showToast(
      `Empresa ativa: ${target?.name?.trim() || 'Empresa sem nome'}`,
      undefined,
      'ok'
    );
  };

  const handleCreateCompanyFromModal = (
    name: string,
    area: BusinessArea,
    goToBuilder: boolean
  ) => {
    const freshBrand = createFreshProfile().brand;
    setWorkspace((prev) => {
      const { nextState } = workspaceRepository.createCompany(prev, {
        name,
        businessArea: area,
        brand: {
          ...freshBrand,
          businessType: area,
          logoIcon: AREA_TEMPLATES[area]?.suggestedIcon || 'Building2',
        },
        checklist: {
          ...createFreshProfile().checklist,
          idea: Boolean(name.trim()),
        },
      });
      return nextState;
    });
    setIsCompanySwitcherOpen(false);
    setIsEditingCalendar(false);
    setCurrentView(goToBuilder ? 'calendar_builder' : 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteCompany = (companyId: string) => {
    const deleted = workspace.companies.find((c) => c.id === companyId);
    setWorkspace((prev) => workspaceRepository.deleteCompany(prev, companyId));
    setPendingDeleteCompany(null);
    showToast(
      `Empresa removida`,
      deleted?.name ? `"${deleted.name}" foi eliminada.` : undefined,
      'ok'
    );
  };

  const handleKeepOnlyActiveCompany = () => {
    setWorkspace((prev) => {
      const active =
        prev.companies.find((c) => c.id === prev.activeCompanyId) ||
        prev.companies[0];
      if (!active) return prev;
      const nextState: WorkspaceState = {
        ...prev,
        activeCompanyId: active.id,
        companies: [active],
      };
      workspaceRepository.saveWorkspace(nextState);
      return nextState;
    });
    setIsCompanySwitcherOpen(false);
    showToast(
      'Apenas 1 empresa ativa mantida',
      'As restantes empresas foram removidas.',
      'ok'
    );
  };

  const handlePurchaseStoreItem = (
    item: BizStoreItem
  ): { ok: boolean; error?: string } => {
    const owned = workspace.purchasedStoreItemIds || [];
    if (owned.includes(item.id)) {
      return { ok: true };
    }
    const currentCoins = workspace.bizCoins || 0;
    if (currentCoins < item.price) {
      const missing = item.price - currentCoins;
      showToast(
        'BizCoins insuficientes',
        `Faltam-te ${missing} BizCoins para desbloquear "${item.title}".`,
        'err'
      );
      return {
        ok: false,
        error: `Precisas de mais ${missing} BizCoins para desbloquear este item.`,
      };
    }

    setWorkspace((prev) => {
      const prevCoins = prev.bizCoins || 0;
      if (prevCoins < item.price) return prev;
      const prevOwned = prev.purchasedStoreItemIds || [];
      if (prevOwned.includes(item.id)) return prev;

      const updatedCompanyState = workspaceRepository.updateCompany(
        prev,
        prev.activeCompanyId,
        (company) =>
          appendActivity(
            company,
            'sistema',
            `Desbloqueado na Loja: ${item.title}`,
            `-${item.price} BizCoins`
          )
      );

      const nextState: WorkspaceState = {
        ...updatedCompanyState,
        bizCoins: Math.max(0, prevCoins - item.price),
        purchasedStoreItemIds: [...prevOwned, item.id],
      };
      workspaceRepository.saveWorkspace(nextState);
      return nextState;
    });

    showToast(
      `Desbloqueado: ${item.title}`,
      `Investiste ${item.price} BizCoins na Loja StartBiz.`,
      'ok'
    );
    return { ok: true };
  };

  const handleApplyStoreBrandPreset = (preset: BizStoreBrandPreset) => {
    applyProfileUpdate(
      (prev) => ({
        ...prev,
        name: prev.name.trim() ? prev.name : preset.brandNameSuggestion,
        businessArea: preset.businessArea,
        brand: {
          ...prev.brand,
          businessType: preset.businessArea,
          colors: preset.colors,
          style: preset.style,
          logoIcon: preset.logoIcon,
          slogan: preset.slogan,
        },
        checklist: {
          ...prev.checklist,
          idea: true,
          identity: true,
        },
      }),
      {
        category: 'marca',
        title: `Identidade aplicada da Loja: ${preset.brandNameSuggestion}`,
        detail: preset.slogan,
      }
    );
    showToast(
      `Identidade "${preset.brandNameSuggestion}" aplicada!`,
      'Cores, estilo, ícone e slogan atualizados na tua empresa.',
      'ok'
    );
  };

  const handleSaveStoreTipsToNotes = (item: BizStoreItem) => {
    const lines: string[] = [];
    if (item.tipsContent && item.tipsContent.length > 0) {
      item.tipsContent.forEach((tip, i) => {
        lines.push(`${i + 1}. ${tip.title}\n${tip.detail}`);
      });
    } else if (item.kitHighlights && item.kitHighlights.length > 0) {
      item.kitHighlights.forEach((h, i) => {
        lines.push(`${i + 1}. ${h}`);
      });
    } else {
      lines.push(item.description);
    }

    const nowIso = new Date().toISOString();
    const newNote: CompanyNote = {
      id: `note-store-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      title: `[Loja StartBiz] ${item.title}`,
      content: lines.join('\n\n'),
      category: item.category === 'tips_pack' ? 'Marketing' : 'Geral',
      colorTag: 'amber',
      isPinned: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    applyProfileUpdate(
      (prev) => ({
        ...prev,
        notes: [newNote, ...(prev.notes || [])],
      }),
      {
        category: 'sistema',
        title: `Pacote guardado nas notas: ${item.title}`,
      }
    );
    showToast('Guardado nas Notas da Empresa', item.title, 'ok');
  };

  const handleExportBackupPng = async (
    company: CompanyProfile
  ): Promise<ExportCompanyBackupPngResult> => {
    const report = computeCompanyProgress(company);
    const { exportCompanyBackupPng } = await import('./utils/backupPngExporter');
    const result = await exportCompanyBackupPng({
      profile: company,
      progressReport: report,
      bizCoins: workspace.bizCoins || 0,
      purchasedCount: (workspace.purchasedStoreItemIds || []).length,
      language: settings.language,
    });

    applyProfileUpdate(
      (prev) => ({
        ...prev,
        unlockedAchievements: {
          ...(prev.unlockedAchievements || {}),
          backup_safe:
            prev.unlockedAchievements?.backup_safe || new Date().toISOString(),
        },
      }),
      {
        category: 'sistema',
        title: 'Cópia de segurança visual (.png) gerada',
        detail: `${result.pageCount} páginas consolidadas num único ficheiro PNG.`,
      }
    );

    if (result.ok) {
      showToast(
        'Cópia de Segurança PNG exportada!',
        `${result.filename} (${result.pageCount} páginas num único ficheiro .png).`,
        'ok'
      );
    } else {
      showToast(
        'Pré-visualização PNG pronta',
        result.error || 'Usa o botão "Descarregar Imagem PNG" abaixo.',
        'err'
      );
    }

    return result;
  };

  const handleExportCompanyJson = (
    company: CompanyProfile
  ): { ok: boolean; filename: string; json: string; error?: string } => {
    try {
      const slug = (company.name || 'empresa')
        .toLowerCase()
        .replace(/[^a-z0-9]+/gi, '-')
        .replace(/(^-|-$)/g, '');
      const filename = `startbiz-${slug || 'empresa'}.json`;
      const content = workspaceRepository.exportCompanyJson(company);
      const dlRes = triggerJsonDownload(filename, content);

      applyProfileUpdate(
        (prev) => ({
          ...prev,
          unlockedAchievements: {
            ...(prev.unlockedAchievements || {}),
            backup_safe: prev.unlockedAchievements?.backup_safe || new Date().toISOString(),
          },
        }),
        {
          category: 'sistema',
          title: 'Cópia de segurança da empresa exportada',
        }
      );

      if (!dlRes.ok) {
        showToast(
          'Backup gerado (usa Copiar JSON)',
          dlRes.error || 'O navegador bloqueou a transferência automática; usa o botão Copiar Backup.',
          'err'
        );
        return { ok: false, filename, json: content, error: dlRes.error };
      }

      showToast('Backup da empresa exportado (.json)', filename, 'ok');
      return { ok: true, filename, json: content };
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Falha ao gerar backup da empresa.';
      showToast('Erro ao exportar backup', errorMsg, 'err');
      return { ok: false, filename: 'startbiz-empresa.json', json: '', error: errorMsg };
    }
  };

  const handleExportWorkspaceJson = (): {
    ok: boolean;
    filename: string;
    json: string;
    error?: string;
  } => {
    try {
      const updatedState: WorkspaceState = {
        ...workspace,
        lastBackupAt: new Date().toISOString(),
      };
      const filename = `startbiz-workspace-${new Date().toISOString().split('T')[0]}.json`;
      const content = workspaceRepository.exportWorkspaceJson(updatedState);
      const dlRes = triggerJsonDownload(filename, content);
      const saveRes = workspaceRepository.saveWorkspace(updatedState);
      setWorkspace(updatedState);

      if (!dlRes.ok) {
        showToast(
          'Backup gerado (usa Copiar JSON)',
          dlRes.error || 'O navegador bloqueou o download automático; copia o texto JSON abaixo.',
          'err'
        );
        return { ok: false, filename, json: content, error: dlRes.error };
      }

      if (!saveRes.ok && saveRes.error) {
        showToast('Backup descarregado com aviso', saveRes.error, 'err');
        workspaceRepository.clearLastSaveError();
        return { ok: true, filename, json: content };
      }

      showToast('Backup completo exportado (.json)', filename, 'ok');
      return { ok: true, filename, json: content };
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Falha ao gerar backup completo.';
      showToast('Erro ao exportar backup', errorMsg, 'err');
      return { ok: false, filename: 'startbiz-workspace.json', json: '', error: errorMsg };
    }
  };

  const handleImportBackupJson = (
    rawJson: string
  ): { ok: boolean; message: string } => {
    const res = workspaceRepository.importBackupJson(rawJson, workspace);
    if (res.ok === false) {
      return { ok: false, message: res.error };
    }
    setWorkspace(res.nextState);
    const msg =
      res.importedCount === 1
        ? '1 empresa restaurada com sucesso!'
        : `${res.importedCount} empresas restauradas com sucesso!`;
    showToast('Backup restaurado', msg, 'ok');
    return { ok: true, message: msg };
  };

  // 1. Ecrã Inicial (Landing + Pergunta Computador ou Telemóvel)
  if (currentView === 'intro') {
    return (
      <>
        <LandingPage
          profile={continuableCompany}
          deviceMode={settings.deviceMode}
          experienceMode={settings.experienceMode}
          language={settings.language}
          authUser={authSession?.user || null}
          onSelectDeviceMode={handleSelectDeviceMode}
          onSelectExperienceMode={handleSelectExperienceMode}
          onStartNewBusiness={() => handleStartNewBusiness()}
          onStartKidsBusiness={() => handleStartNewBusiness('kids')}
          onContinueExisting={handleContinueSavedBusiness}
          onOpenAuth={handleOpenAuthModal}
          onLogout={handleLogoutAccount}
          onOpenAcademy={() => {
            setCurrentView('academy');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenTutorial={() => {
            setCurrentView('tutorial');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenTips={() => {
            setCurrentView('tips');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLaunchInstantCompany={handleLaunchInstantCompany}
        />
        {authModalOpen && (
          <Suspense fallback={null}>
            <AuthModal
              isOpen={authModalOpen}
              initialMode={authModalMode}
              onClose={() => setAuthModalOpen(false)}
              onSubmitLogin={handleLoginAccount}
              onSubmitRegister={handleRegisterAccount}
              onContinueAsGuest={() => {
                setAuthModalOpen(false);
                handleStartNewBusiness();
              }}
            />
          </Suspense>
        )}
      </>
    );
  }

  const isGlobalTab =
    currentView === 'home' ||
    currentView === 'store' ||
    currentView === 'academy' ||
    currentView === 'progress' ||
    currentView === 'history' ||
    currentView === 'tutorial' ||
    currentView === 'tips' ||
    currentView === 'settings';
  const isToolView =
    currentView !== 'calendar_builder' && !isGlobalTab;

  const activeBlockMeta = CALENDAR_TASK_BLOCKS.find(
    (b) => b.targetView === currentView
  );
  const activeTaskTitle = activeBlockMeta
    ? strings.taskTitles[activeBlockMeta.id] || activeBlockMeta.title
    : '';

  const handleShellNavigate = (target: WorkspaceViewId) => {
    setAutoOpenCalendarGenerator(false);
    if (target === 'calendar_builder') {
      setIsEditingCalendar(Boolean(activeProfile.isCalendarCompleted));
    }
    setCurrentView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Suspense fallback={<ViewLoadingFallback />}>
        <WorkspaceShell
          currentView={currentView}
          activeProfile={activeProfile}
          companiesCount={workspace.companies.length}
          bizCoins={workspace.bizCoins || 0}
          language={settings.language}
          theme={settings.theme}
          deviceMode={settings.deviceMode}
          experienceMode={settings.experienceMode}
          authUser={authSession?.user || null}
          activeTaskTitle={activeTaskTitle}
          isToolView={isToolView}
          isGlobalTab={isGlobalTab}
          onNavigate={handleShellNavigate}
          onToggleTheme={() =>
            handleUpdateSettings({
              theme: settings.theme === 'dark' ? 'light' : 'dark',
            })
          }
          onToggleExperienceMode={() =>
            handleUpdateSettings({
              experienceMode: settings.experienceMode === 'kids' ? 'standard' : 'kids',
            })
          }
          onOpenCompanySwitcher={() => setIsCompanySwitcherOpen(true)}
          onOpenLanding={() => {
            setCurrentView('intro');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenAuth={handleOpenAuthModal}
          onLogout={handleLogoutAccount}
          onBlockedNavAttempt={() =>
            showToast(
              'Completa os blocos obrigatórios',
              'Adiciona todos os blocos obrigatórios no calendário para abrir o Menu Inicial.',
              'err'
            )
          }
        >
          <ToastBanner toast={toast} onDismiss={dismissToast} />

          <Suspense fallback={<ViewLoadingFallback />}>
          {/* Construtor do Calendário de Tarefas */}
          {currentView === 'calendar_builder' && (
            <CalendarBuilderView
              key={activeProfile.id}
              initialBlocks={activeProfile.weeklyCalendar || []}
              initialCalendarSettings={activeProfile.calendarSettings}
              companyName={activeProfile.name}
              language={settings.language}
              theme={settings.theme}
              deviceMode={settings.deviceMode}
              experienceMode={settings.experienceMode}
              onConfirmCalendar={handleConfirmCalendar}
              onBackToLanding={() => {
                setAutoOpenCalendarGenerator(false);
                if (isEditingCalendar && activeProfile.isCalendarCompleted) {
                  setIsEditingCalendar(false);
                  setCurrentView('home');
                } else {
                  setCurrentView('intro');
                }
              }}
              isEditingExisting={isEditingCalendar}
              autoOpenGenerator={autoOpenCalendarGenerator}
              onConsumeAutoOpenGenerator={() => setAutoOpenCalendarGenerator(false)}
            />
          )}

          {/* Aba 1: Centro de Comando (Painel de Controlo + Calendário Semanal) */}
          {currentView === 'home' && (
            <HomeMenuView
              key={activeProfile.id}
              profile={activeProfile}
              companiesCount={workspace.companies.length}
              language={settings.language}
              theme={settings.theme}
              deviceMode={settings.deviceMode}
              experienceMode={settings.experienceMode}
              onOpenCalendarTask={handleOpenCalendarTask}
              onEditCalendar={() => {
                setAutoOpenCalendarGenerator(false);
                setIsEditingCalendar(true);
                setCurrentView('calendar_builder');
              }}
              onGenerateCalendar={() => {
                setIsEditingCalendar(Boolean(activeProfile.isCalendarCompleted));
                setAutoOpenCalendarGenerator(true);
                setCurrentView('calendar_builder');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onUpdateCalendarBlocks={handleUpdateCalendarBlocks}
              onOpenCompanySwitcher={() => setIsCompanySwitcherOpen(true)}
              onNavigateTab={(tab) => {
                setCurrentView(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Loja StartBiz (BizCoins) */}
          {currentView === 'store' && (
            <BizStoreView
              bizCoins={workspace.bizCoins || 0}
              purchasedItemIds={workspace.purchasedStoreItemIds || []}
              activeProfile={activeProfile}
              deviceMode={settings.deviceMode}
              experienceMode={settings.experienceMode}
              onPurchaseItem={handlePurchaseStoreItem}
              onApplyBrandPreset={handleApplyStoreBrandPreset}
              onSaveTipsToNotes={handleSaveStoreTipsToNotes}
              onOpenCalendar={() => {
                setIsEditingCalendar(Boolean(activeProfile.isCalendarCompleted));
                setCurrentView('calendar_builder');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenProgress={() => {
                setCurrentView('progress');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Escola Digital: Sistema de Aulas Business Kids (15 Aulas) */}
          {currentView === 'academy' && (
            <BusinessKidsAcademyView
              key={activeProfile.id}
              profile={activeProfile}
              deviceMode={settings.deviceMode}
              experienceMode={settings.experienceMode}
              onUpdateAcademyProgress={handleUpdateAcademyProgress}
              onNotify={showToast}
            />
          )}

          {/* Aba 2: Progresso, Metas e Conquistas */}
          {currentView === 'progress' && (
            <ProgressAndGoalsView
              key={activeProfile.id}
              profile={activeProfile}
              deviceMode={settings.deviceMode}
              theme={settings.theme}
              onUpdateGoals={handleUpdateGoals}
              onOpenTool={handleOpenCalendarTask}
            />
          )}

          {/* Aba 3: Histórico de Atividades */}
          {currentView === 'history' && (
            <ActivityHistoryView
              key={activeProfile.id}
              profile={activeProfile}
              deviceMode={settings.deviceMode}
            />
          )}

          {/* Aba 4: Tutorial */}
          {currentView === 'tutorial' && (
            <TutorialView
              language={settings.language}
              deviceMode={settings.deviceMode}
            />
          )}

          {/* Aba 5: Dicas */}
          {currentView === 'tips' && (
            <EducationalTipsView
              language={settings.language}
              deviceMode={settings.deviceMode}
            />
          )}

          {/* Aba 6: Definições */}
          {currentView === 'settings' && (
            <SettingsView
              settings={settings}
              companies={workspace.companies}
              activeCompany={activeProfile}
              authUser={authSession?.user || null}
              onUpdateSettings={handleUpdateSettings}
              onSwitchCompany={handleSwitchCompany}
              onOpenCompanySwitcher={() => setIsCompanySwitcherOpen(true)}
              onDeleteCompany={handleDeleteCompany}
              onExportBackupPng={handleExportBackupPng}
              onExportCompanyJson={handleExportCompanyJson}
              onExportWorkspaceJson={handleExportWorkspaceJson}
              onImportBackupJson={handleImportBackupJson}
              onOpenTutorial={() => {
                setCurrentView('tutorial');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenAuth={handleOpenAuthModal}
              onLogout={handleLogoutAccount}
            />
          )}

          {/* Áreas da Empresa (abertas pelos blocos do calendário e atalhos do Centro de Comando) */}
          {isToolView && (
            <div className={isMobile ? 'max-w-md mx-auto w-full overflow-x-hidden' : ''}>
              {currentView === 'idea' && (
                <IdeaStepView
                  key={activeProfile.id}
                  profile={activeProfile}
                  onUpdateProfile={handleUpdateProfile}
                  onSelectArchetype={handleSelectArchetype}
                  onNavigateTool={handleOpenCalendarTask}
                />
              )}

              {currentView === 'client' && (
                <ClientStepView
                  key={activeProfile.id}
                  profile={activeProfile}
                  onUpdateProfile={handleUpdateProfile}
                  onNavigateTool={handleOpenCalendarTask}
                />
              )}

              {currentView === 'brand' && (
                <BrandIdentityTool
                  key={activeProfile.id}
                  profile={activeProfile}
                  onUpdateBrand={handleUpdateBrand}
                  onUpdateSlogan={handleUpdateSlogan}
                  onUpdateName={handleUpdateName}
                  onNavigateTool={handleOpenCalendarTask}
                />
              )}

              {currentView === 'finances' && (
                <FinancialCalculator
                  key={activeProfile.id}
                  profile={activeProfile}
                  onUpdateFinancials={handleUpdateFinancials}
                  onRecordSale={handleRecordSale}
                  onAddTransaction={handleAddTransaction}
                  onDeleteTransaction={handleDeleteTransaction}
                  onNavigateTool={handleOpenCalendarTask}
                />
              )}

              {currentView === 'produtos' && (
                <BusinessManagementHub
                  key={`${activeProfile.id}-produtos`}
                  profile={activeProfile}
                  activeSection="produtos"
                  lockedSection={true}
                  onUpdateProfile={handleUpdateProfile}
                  onRecordSale={handleRecordSale}
                  onNavigateTool={handleOpenCalendarTask}
                />
              )}

              {currentView === 'marketing' && (
                <MarketingHub
                  key={activeProfile.id}
                  profile={activeProfile}
                  onUpdateProfile={handleUpdateProfile}
                  onNavigateTool={handleOpenCalendarTask}
                />
              )}

              {currentView === 'equipa' && (
                <BusinessManagementHub
                  key={`${activeProfile.id}-equipa`}
                  profile={activeProfile}
                  activeSection="equipa"
                  lockedSection={true}
                  onUpdateProfile={handleUpdateProfile}
                  onNavigateTool={handleOpenCalendarTask}
                />
              )}

              {currentView === 'test' && (
                <CompanyAuditSession
                  key={activeProfile.id}
                  profile={activeProfile}
                />
              )}

              {currentView === 'plan' && (
                <BusinessPlanView key={activeProfile.id} profile={activeProfile} />
              )}

              {currentView === 'presentation' && (
                <PresentationPreparationView
                  key={activeProfile.id}
                  profile={activeProfile}
                />
              )}
            </div>
          )}
          </Suspense>
        </WorkspaceShell>
      </Suspense>

      {/* Modal Multi-Empresa */}
      {isCompanySwitcherOpen && (
        <Suspense fallback={null}>
          <CompanySwitcherModal
            isOpen={isCompanySwitcherOpen}
            companies={workspace.companies}
            activeCompanyId={activeProfile.id}
            onClose={() => setIsCompanySwitcherOpen(false)}
            onSwitchCompany={handleSwitchCompany}
            onCreateCompany={handleCreateCompanyFromModal}
            onKeepOnlyActiveCompany={handleKeepOnlyActiveCompany}
            onRequestDeleteCompany={(company) => {
              setIsCompanySwitcherOpen(false);
              setPendingDeleteCompany(company);
            }}
          />
        </Suspense>
      )}

      {/* Diálogo de Confirmação de Remoção de Empresa */}
      {pendingDeleteCompany && (
        <Suspense fallback={null}>
          <ConfirmDialog
            isOpen={Boolean(pendingDeleteCompany)}
            title="Eliminar empresa"
            message={`Tens a certeza que queres eliminar "${pendingDeleteCompany.name || 'Empresa sem nome'}"? Todos os dados desta empresa serão removidos.`}
            confirmLabel="Eliminar empresa"
            cancelLabel="Cancelar"
            destructive
            onConfirm={() => {
              handleDeleteCompany(pendingDeleteCompany.id);
              setPendingDeleteCompany(null);
            }}
            onCancel={() => setPendingDeleteCompany(null)}
          />
        </Suspense>
      )}

      {authModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            isOpen={authModalOpen}
            initialMode={authModalMode}
            onClose={() => setAuthModalOpen(false)}
            onSubmitLogin={handleLoginAccount}
            onSubmitRegister={handleRegisterAccount}
          />
        </Suspense>
      )}
    </>
  );
}

