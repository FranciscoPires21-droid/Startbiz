import {
  ActivityCategory,
  ActivityLogEntry,
  CompanyNote,
  CompanyProfile,
  WorkspaceState,
} from '../types';
import {
  STORAGE_KEY,
  NOTES_STORAGE_KEY,
  createFreshProfile,
  loadSavedNotes,
} from './storage';
import { normalizeAcademyProgress } from './academyProgress';

export const WORKSPACE_STORAGE_KEY = 'startbiz_workspace_v3';
const MAX_BACKUP_BYTES = 5 * 1024 * 1024; // 5 MB safety limit
const MAX_COMPANIES_PER_WORKSPACE = 50;

export interface WorkspaceRepository {
  setLocalPersistenceEnabled(enabled: boolean): void;
  loadWorkspace(): WorkspaceState;
  saveWorkspace(state: WorkspaceState): { ok: boolean; error?: string };
  createCompany(
    state: WorkspaceState,
    initialOverrides?: Partial<CompanyProfile>
  ): { nextState: WorkspaceState; newCompany: CompanyProfile };
  switchCompany(state: WorkspaceState, companyId: string): WorkspaceState;
  deleteCompany(state: WorkspaceState, companyId: string): WorkspaceState;
  updateCompany(
    state: WorkspaceState,
    companyId: string,
    updater: (prev: CompanyProfile) => CompanyProfile
  ): WorkspaceState;
  exportWorkspaceJson(state: WorkspaceState): string;
  exportCompanyJson(company: CompanyProfile): string;
  importBackupJson(
    rawJson: string,
    currentState: WorkspaceState
  ): { ok: true; nextState: WorkspaceState; importedCount: number } | { ok: false; error: string };
  getLastSaveError(): string | null;
  clearLastSaveError(): void;
}

function isPlainRecord(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function asRecord(val: unknown): Record<string, unknown> {
  return isPlainRecord(val) ? val : {};
}

function sanitizeFiniteNonNegative(val: unknown, fallback = 0): number {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

export function normalizeCompany(raw: Partial<CompanyProfile>): CompanyProfile {
  const fresh = createFreshProfile();
  const safeRaw: Partial<CompanyProfile> = isPlainRecord(raw) ? raw : {};
  const rawFin = asRecord(safeRaw.financials);
  const rawBrand = asRecord(safeRaw.brand);
  const rawChecklist = asRecord(safeRaw.checklist);

  const rawForecasts = Array.isArray(rawFin.forecasts)
    ? rawFin.forecasts.filter((f): f is Record<string, unknown> => isPlainRecord(f))
    : [];

  return {
    ...fresh,
    ...safeRaw,
    id:
      typeof safeRaw.id === 'string' && safeRaw.id.trim()
        ? safeRaw.id.trim().slice(0, 80)
        : fresh.id,
    name: typeof safeRaw.name === 'string' ? safeRaw.name : fresh.name,
    description: typeof safeRaw.description === 'string' ? safeRaw.description : fresh.description,
    productService:
      typeof safeRaw.productService === 'string' ? safeRaw.productService : fresh.productService,
    targetAudience:
      typeof safeRaw.targetAudience === 'string' ? safeRaw.targetAudience : fresh.targetAudience,
    problemSolved:
      typeof safeRaw.problemSolved === 'string' ? safeRaw.problemSolved : fresh.problemSolved,
    location: typeof safeRaw.location === 'string' ? safeRaw.location : fresh.location,
    financials: {
      averagePrice: sanitizeFiniteNonNegative(rawFin.averagePrice, 0),
      expectedClients: Math.floor(sanitizeFiniteNonNegative(rawFin.expectedClients, 0)),
      unitCost: sanitizeFiniteNonNegative(rawFin.unitCost, 0),
      fixedCosts: sanitizeFiniteNonNegative(rawFin.fixedCosts, 0),
      initialInvestment: sanitizeFiniteNonNegative(rawFin.initialInvestment, 0),
      monthlySalesTarget: sanitizeFiniteNonNegative(rawFin.monthlySalesTarget, 0),
      forecasts:
        rawForecasts.length > 0
          ? rawForecasts.map((f, idx) => ({
              month:
                typeof f.month === 'string' && f.month.trim()
                  ? f.month
                  : fresh.financials.forecasts[idx]?.month || `Mês ${idx + 1}`,
              clients: Math.floor(sanitizeFiniteNonNegative(f.clients, 0)),
            }))
          : fresh.financials.forecasts,
    },
    brand: {
      ...fresh.brand,
      ...(safeRaw.brand && isPlainRecord(safeRaw.brand) ? safeRaw.brand : {}),
      slogan: typeof rawBrand.slogan === 'string' ? rawBrand.slogan : fresh.brand.slogan,
      logoIcon: typeof rawBrand.logoIcon === 'string' ? rawBrand.logoIcon : fresh.brand.logoIcon,
    },
    checklist: {
      idea: Boolean(rawChecklist.idea),
      targetAudience: Boolean(rawChecklist.targetAudience),
      product: Boolean(rawChecklist.product),
      identity: Boolean(rawChecklist.identity),
      finances: Boolean(rawChecklist.finances),
      marketing: Boolean(rawChecklist.marketing),
      objectives: Boolean(rawChecklist.objectives),
    },
    marketingChannels: Array.isArray(safeRaw.marketingChannels)
      ? safeRaw.marketingChannels.filter((c): c is string => typeof c === 'string')
      : [],
    companyObjectives: Array.isArray(safeRaw.companyObjectives)
      ? safeRaw.companyObjectives.filter((c): c is string => typeof c === 'string')
      : [],
    nextSteps: Array.isArray(safeRaw.nextSteps)
      ? safeRaw.nextSteps.filter((c): c is string => typeof c === 'string')
      : [],
    clients: Array.isArray(safeRaw.clients) ? safeRaw.clients.filter(isPlainRecord) : [],
    products: Array.isArray(safeRaw.products) ? safeRaw.products.filter(isPlainRecord) : [],
    transactions: Array.isArray(safeRaw.transactions)
      ? safeRaw.transactions.filter(isPlainRecord)
      : [],
    campaigns: Array.isArray(safeRaw.campaigns) ? safeRaw.campaigns.filter(isPlainRecord) : [],
    socialAccounts: Array.isArray(safeRaw.socialAccounts)
      ? safeRaw.socialAccounts.filter(isPlainRecord)
      : [],
    team: Array.isArray(safeRaw.team) ? safeRaw.team.filter(isPlainRecord) : [],
    goals: Array.isArray(safeRaw.goals) ? safeRaw.goals.filter(isPlainRecord) : [],
    tasks: Array.isArray(safeRaw.tasks) ? safeRaw.tasks.filter(isPlainRecord) : [],
    sales: Array.isArray(safeRaw.sales) ? safeRaw.sales.filter(isPlainRecord) : [],
    notes: Array.isArray(safeRaw.notes) ? safeRaw.notes.filter(isPlainRecord) : [],
    weeklyCalendar: Array.isArray(safeRaw.weeklyCalendar)
      ? safeRaw.weeklyCalendar.filter(isPlainRecord)
      : [],
    calendarSettings: isPlainRecord(safeRaw.calendarSettings)
      ? {
          startHour: Math.max(
            5,
            Math.min(18, Math.floor(sanitizeFiniteNonNegative(safeRaw.calendarSettings.startHour, 8)))
          ),
          endHour: Math.max(
            9,
            Math.min(23, Math.floor(sanitizeFiniteNonNegative(safeRaw.calendarSettings.endHour, 20)))
          ),
        }
      : { startHour: 8, endHour: 20 },
    isCalendarCompleted: Boolean(safeRaw.isCalendarCompleted),
    activityHistory: Array.isArray(safeRaw.activityHistory)
      ? safeRaw.activityHistory.filter(isPlainRecord).slice(0, 300)
      : [],
    unlockedAchievements: isPlainRecord(safeRaw.unlockedAchievements)
      ? safeRaw.unlockedAchievements
      : {},
    rewardedAchievements: isPlainRecord(safeRaw.rewardedAchievements)
      ? safeRaw.rewardedAchievements
      : {},
    rewardedCalendarBlockIds: Array.isArray(safeRaw.rewardedCalendarBlockIds)
      ? safeRaw.rewardedCalendarBlockIds.filter((id): id is string => typeof id === 'string')
      : [],
    calendarSetupRewarded: Boolean(safeRaw.calendarSetupRewarded),
    businessKidsAcademy: normalizeAcademyProgress(safeRaw.businessKidsAcademy),
  };
}

export function createActivityEntry(
  category: ActivityCategory,
  title: string,
  detail?: string
): ActivityLogEntry {
  return {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    category,
    title,
    detail,
  };
}

export function appendActivity(
  company: CompanyProfile,
  category: ActivityCategory,
  title: string,
  detail?: string
): CompanyProfile {
  const entry = createActivityEntry(category, title, detail);
  const existing = company.activityHistory || [];
  // Keep latest 300 entries per company to avoid exceeding localStorage quota
  return {
    ...company,
    activityHistory: [entry, ...existing].slice(0, 300),
  };
}

export function createFreshWorkspaceState(): WorkspaceState {
  const fresh = normalizeCompany(createFreshProfile());
  return {
    version: 3,
    activeCompanyId: fresh.id,
    companies: [fresh],
    bizCoins: 0,
    purchasedStoreItemIds: [],
  };
}

export function normalizeWorkspaceState(
  raw: Partial<WorkspaceState> | null | undefined
): WorkspaceState {
  if (!raw || !isPlainRecord(raw) || !Array.isArray(raw.companies) || raw.companies.length === 0) {
    return createFreshWorkspaceState();
  }
  const validEntries = raw.companies.filter((c) => isPlainRecord(c));
  if (validEntries.length === 0) {
    return createFreshWorkspaceState();
  }

  const companies = validEntries
    .slice(0, MAX_COMPANIES_PER_WORKSPACE)
    .map((c) => normalizeCompany(c as Partial<CompanyProfile>));
  const activeExists = companies.some((c) => c.id === raw.activeCompanyId);

  return {
    version: 3,
    activeCompanyId: activeExists ? raw.activeCompanyId! : companies[0].id,
    companies,
    lastBackupAt: typeof raw.lastBackupAt === 'string' ? raw.lastBackupAt : undefined,
    bizCoins:
      typeof raw.bizCoins === 'number' && Number.isFinite(raw.bizCoins)
        ? Math.max(0, Math.floor(raw.bizCoins))
        : 0,
    purchasedStoreItemIds: Array.isArray(raw.purchasedStoreItemIds)
      ? Array.from(
          new Set(raw.purchasedStoreItemIds.filter((id): id is string => typeof id === 'string'))
        )
      : [],
  };
}

class LocalStorageWorkspaceRepository implements WorkspaceRepository {
  private lastSaveError: string | null = null;
  private localPersistenceEnabled = true;

  setLocalPersistenceEnabled(enabled: boolean): void {
    this.localPersistenceEnabled = enabled;
  }

  getLastSaveError(): string | null {
    return this.lastSaveError;
  }

  clearLastSaveError(): void {
    this.lastSaveError = null;
  }

  loadWorkspace(): WorkspaceState {
    try {
      const rawV3 = localStorage.getItem(WORKSPACE_STORAGE_KEY);
      if (rawV3) {
        const parsed = JSON.parse(rawV3) as Partial<WorkspaceState>;
        if (parsed && Array.isArray(parsed.companies) && parsed.companies.length > 0) {
          return normalizeWorkspaceState(parsed);
        }
      }

      // Migração transparente a partir de v2 (STORAGE_KEY + NOTES_STORAGE_KEY)
      const legacyRaw = localStorage.getItem(STORAGE_KEY);
      const legacyNotes: CompanyNote[] = loadSavedNotes();
      if (legacyRaw) {
        const legacyProfile = normalizeCompany(JSON.parse(legacyRaw));
        if (legacyNotes.length > 0 && (!legacyProfile.notes || legacyProfile.notes.length === 0)) {
          legacyProfile.notes = legacyNotes;
        }
        const migrated: WorkspaceState = {
          version: 3,
          activeCompanyId: legacyProfile.id,
          companies: [legacyProfile],
          bizCoins: 0,
          purchasedStoreItemIds: [],
        };
        this.saveWorkspace(migrated);
        return migrated;
      }
    } catch (err) {
      console.error('Erro ao carregar workspace, iniciando recuperação segura:', err);
    }

    const initial = createFreshWorkspaceState();
    this.saveWorkspace(initial);
    return initial;
  }

  saveWorkspace(state: WorkspaceState): { ok: boolean; error?: string } {
    if (!this.localPersistenceEnabled) {
      this.lastSaveError = null;
      return { ok: true };
    }
    try {
      const serialized = JSON.stringify(state);
      localStorage.setItem(WORKSPACE_STORAGE_KEY, serialized);

      // Manter compatibilidade com as chaves legadas para o perfil ativo
      const active =
        state.companies.find((c) => c.id === state.activeCompanyId) || state.companies[0];
      if (active) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(active));
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(active.notes || []));
      }
      this.lastSaveError = null;
      return { ok: true };
    } catch (err) {
      const isQuota =
        err instanceof DOMException &&
        (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED');
      const message = isQuota
        ? 'Espaço de armazenamento local cheio. Exporta um backup JSON e remove imagens pesadas ou empresas antigas.'
        : err instanceof Error
        ? err.message
        : 'Erro ao guardar dados no navegador.';
      this.lastSaveError = message;
      console.error('Failed to save workspace', err);
      return { ok: false, error: message };
    }
  }

  createCompany(
    state: WorkspaceState,
    initialOverrides?: Partial<CompanyProfile>
  ): { nextState: WorkspaceState; newCompany: CompanyProfile } {
    const fresh = normalizeCompany({
      ...createFreshProfile(),
      ...initialOverrides,
      id: `empresa-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    });
    const logged = appendActivity(
      fresh,
      'empresa',
      'Nova empresa criada',
      fresh.name ? `Empresa "${fresh.name}" iniciada.` : 'Espaço de trabalho iniciado.'
    );
    const nextState: WorkspaceState = {
      ...state,
      activeCompanyId: logged.id,
      companies: [...state.companies, logged],
    };
    this.saveWorkspace(nextState);
    return { nextState, newCompany: logged };
  }

  switchCompany(state: WorkspaceState, companyId: string): WorkspaceState {
    if (!state.companies.some((c) => c.id === companyId)) return state;
    const nextState: WorkspaceState = {
      ...state,
      activeCompanyId: companyId,
    };
    this.saveWorkspace(nextState);
    return nextState;
  }

  deleteCompany(state: WorkspaceState, companyId: string): WorkspaceState {
    const remaining = state.companies.filter((c) => c.id !== companyId);
    if (remaining.length === 0) {
      const fresh = normalizeCompany(createFreshProfile());
      const nextState: WorkspaceState = {
        ...state,
        activeCompanyId: fresh.id,
        companies: [fresh],
      };
      this.saveWorkspace(nextState);
      return nextState;
    }
    const nextActive =
      state.activeCompanyId === companyId ? remaining[0].id : state.activeCompanyId;
    const nextState: WorkspaceState = {
      ...state,
      activeCompanyId: nextActive,
      companies: remaining,
    };
    this.saveWorkspace(nextState);
    return nextState;
  }

  updateCompany(
    state: WorkspaceState,
    companyId: string,
    updater: (prev: CompanyProfile) => CompanyProfile
  ): WorkspaceState {
    const companies = state.companies.map((c) => {
      if (c.id !== companyId) return c;
      const updated = updater(c);
      return {
        ...updated,
        updatedAt: new Date().toISOString(),
      };
    });
    const nextState: WorkspaceState = {
      ...state,
      companies,
    };
    this.saveWorkspace(nextState);
    return nextState;
  }

  exportWorkspaceJson(state: WorkspaceState): string {
    return JSON.stringify(
      {
        format: 'startbiz-backup-v3',
        exportedAt: new Date().toISOString(),
        workspace: state,
      },
      null,
      2
    );
  }

  exportCompanyJson(company: CompanyProfile): string {
    return JSON.stringify(
      {
        format: 'startbiz-company-v3',
        exportedAt: new Date().toISOString(),
        company,
      },
      null,
      2
    );
  }

  importBackupJson(
    rawJson: string,
    currentState: WorkspaceState
  ): { ok: true; nextState: WorkspaceState; importedCount: number } | { ok: false; error: string } {
    if (typeof rawJson !== 'string' || !rawJson.trim()) {
      return { ok: false, error: 'O ficheiro de cópia de segurança está vazio.' };
    }
    if (rawJson.length > MAX_BACKUP_BYTES) {
      return {
        ok: false,
        error: 'O ficheiro excede o tamanho máximo suportado (5 MB).',
      };
    }

    try {
      const parsed = JSON.parse(rawJson);
      if (!isPlainRecord(parsed)) {
        return { ok: false, error: 'Ficheiro JSON inválido.' };
      }

      // Full workspace backup
      if (
        isPlainRecord(parsed.workspace) &&
        Array.isArray(parsed.workspace.companies) &&
        parsed.workspace.companies.length > 0
      ) {
        const validObjects = parsed.workspace.companies.filter((c) => isPlainRecord(c));
        if (validObjects.length === 0) {
          return { ok: false, error: 'Nenhuma empresa válida encontrada no ficheiro.' };
        }

        const importedCompanies = validObjects
          .slice(0, MAX_COMPANIES_PER_WORKSPACE)
          .map((c) => normalizeCompany(c as Partial<CompanyProfile>));

        // Merge safely without destroying existing companies unless identical IDs
        const mergedMap = new Map<string, CompanyProfile>();
        currentState.companies.forEach((c) => mergedMap.set(c.id, c));
        importedCompanies.forEach((c: CompanyProfile) => {
          const withLog = appendActivity(c, 'sistema', 'Cópia de segurança restaurada');
          mergedMap.set(withLog.id, withLog);
        });
        const mergedList = Array.from(mergedMap.values()).slice(0, MAX_COMPANIES_PER_WORKSPACE);
        const nextActive = importedCompanies[0].id;
        const importedCoins =
          typeof parsed.workspace.bizCoins === 'number' &&
          Number.isFinite(parsed.workspace.bizCoins)
            ? Math.max(0, Math.floor(parsed.workspace.bizCoins))
            : 0;
        const importedPurchases = Array.isArray(parsed.workspace.purchasedStoreItemIds)
          ? parsed.workspace.purchasedStoreItemIds.filter(
              (id): id is string => typeof id === 'string'
            )
          : [];

        const nextState: WorkspaceState = {
          version: 3,
          activeCompanyId: nextActive,
          companies: mergedList,
          lastBackupAt: new Date().toISOString(),
          bizCoins: Math.max(currentState.bizCoins || 0, importedCoins),
          purchasedStoreItemIds: Array.from(
            new Set([...(currentState.purchasedStoreItemIds || []), ...importedPurchases])
          ),
        };
        this.saveWorkspace(nextState);
        return { ok: true, nextState, importedCount: importedCompanies.length };
      }

      // Single company backup
      if (isPlainRecord(parsed.company)) {
        const normalized = appendActivity(
          normalizeCompany(parsed.company as Partial<CompanyProfile>),
          'sistema',
          'Empresa importada de cópia de segurança'
        );
        const exists = currentState.companies.some((c) => c.id === normalized.id);
        const companies = exists
          ? currentState.companies.map((c) => (c.id === normalized.id ? normalized : c))
          : [...currentState.companies, normalized].slice(0, MAX_COMPANIES_PER_WORKSPACE);
        const nextState: WorkspaceState = {
          ...currentState,
          version: 3,
          activeCompanyId: normalized.id,
          companies,
          lastBackupAt: new Date().toISOString(),
        };
        this.saveWorkspace(nextState);
        return { ok: true, nextState, importedCount: 1 };
      }

      // Direct CompanyProfile JSON
      if (typeof parsed.id === 'string' && isPlainRecord(parsed.financials)) {
        const normalized = appendActivity(
          normalizeCompany(parsed as Partial<CompanyProfile>),
          'sistema',
          'Perfil importado de ficheiro JSON'
        );
        const exists = currentState.companies.some((c) => c.id === normalized.id);
        const companies = exists
          ? currentState.companies.map((c) => (c.id === normalized.id ? normalized : c))
          : [...currentState.companies, normalized].slice(0, MAX_COMPANIES_PER_WORKSPACE);
        const nextState: WorkspaceState = {
          ...currentState,
          version: 3,
          activeCompanyId: normalized.id,
          companies,
          lastBackupAt: new Date().toISOString(),
        };
        this.saveWorkspace(nextState);
        return { ok: true, nextState, importedCount: 1 };
      }

      return {
        ok: false,
        error: 'Formato não reconhecido. Usa um ficheiro exportado pelo StartBiz.',
      };
    } catch {
      return {
        ok: false,
        error: 'Não foi possível ler o ficheiro JSON. Verifica se não está corrompido.',
      };
    }
  }
}

export const workspaceRepository: WorkspaceRepository =
  new LocalStorageWorkspaceRepository();
