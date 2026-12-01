import { CompanyProfile, CompanyNote, AppSettings } from '../types';
import { createInitialAcademyProgress } from './academyProgress';

export const STORAGE_KEY = 'startbiz_empresa_profile_v2';
export const NOTES_STORAGE_KEY = 'startbiz_notes_v2';
export const BUSINESS_STARTED_KEY = 'startbiz_has_started_business_v2';
export const SETTINGS_STORAGE_KEY = 'startbiz_app_settings_v1';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  language: 'pt',
  theme: 'light',
  deviceMode: 'desktop',
  experienceMode: 'standard',
};

export function sanitizeAppSettings(raw: unknown): AppSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_APP_SETTINGS };
  }
  const parsed = raw as Partial<AppSettings>;
  return {
    language:
      parsed.language && ['pt', 'en', 'es', 'fr', 'de'].includes(parsed.language)
        ? parsed.language
        : 'pt',
    theme: parsed.theme === 'dark' ? 'dark' : 'light',
    deviceMode: parsed.deviceMode === 'mobile' ? 'mobile' : 'desktop',
    experienceMode: parsed.experienceMode === 'kids' ? 'kids' : 'standard',
  };
}

export function loadAppSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_APP_SETTINGS };
    return sanitizeAppSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_APP_SETTINGS };
  }
}

export function saveAppSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(sanitizeAppSettings(settings)));
  } catch (err) {
    console.error('Failed to save settings', err);
  }
}

export function loadHasStartedBusiness(): boolean {
  try {
    const raw = localStorage.getItem(BUSINESS_STARTED_KEY);
    return raw === 'true';
  } catch {
    return false;
  }
}

export function saveHasStartedBusiness(started: boolean): void {
  try {
    localStorage.setItem(BUSINESS_STARTED_KEY, started ? 'true' : 'false');
  } catch (err) {
    console.error('Failed to save business started state', err);
  }
}

export const EMPTY_PROFILE: CompanyProfile = {
  id: '',
  name: '',
  description: '',
  businessArea: 'Tecnologia',
  productService: '',
  targetAudience: '',
  problemSolved: '',
  location: '',
  createdAt: '',
  updatedAt: '',
  financials: {
    averagePrice: 0,
    expectedClients: 0,
    unitCost: 0,
    fixedCosts: 0,
    initialInvestment: 0,
    monthlySalesTarget: 0,
    forecasts: [
      { month: 'Janeiro', clients: 0 },
      { month: 'Fevereiro', clients: 0 },
      { month: 'Março', clients: 0 },
      { month: 'Abril', clients: 0 },
      { month: 'Maio', clients: 0 },
      { month: 'Junho', clients: 0 },
    ],
  },
  brand: {
    colors: 'azul-branco',
    style: 'Moderno',
    businessType: 'Tecnologia',
    slogan: '',
    logoIcon: 'Laptop',
  },
  marketingChannels: [],
  primaryObjective: '',
  companyObjectives: [],
  nextSteps: [],
  checklist: {
    idea: false,
    targetAudience: false,
    product: false,
    identity: false,
    finances: false,
    marketing: false,
    objectives: false,
  },
  clients: [],
  products: [],
  transactions: [],
  campaigns: [],
  socialAccounts: [],
  team: [],
  goals: [],
  tasks: [],
  sales: [],
  notes: [],
  weeklyCalendar: [],
  calendarSettings: { startHour: 8, endHour: 20 },
  isCalendarCompleted: false,
  activityHistory: [],
  unlockedAchievements: {},
  rewardedAchievements: {},
  rewardedCalendarBlockIds: [],
  calendarSetupRewarded: false,
  businessKidsAcademy: createInitialAcademyProgress(),
};

export function createFreshProfile(): CompanyProfile {
  const now = new Date().toISOString();
  const suffix =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 8);
  return {
    ...EMPTY_PROFILE,
    id: `empresa-${Date.now()}-${suffix}`,
    createdAt: now,
    updatedAt: now,
    financials: {
      ...EMPTY_PROFILE.financials,
      forecasts: EMPTY_PROFILE.financials.forecasts.map((f) => ({ ...f })),
    },
    brand: { ...EMPTY_PROFILE.brand },
    checklist: { ...EMPTY_PROFILE.checklist },
    marketingChannels: [],
    companyObjectives: [],
    nextSteps: [],
    clients: [],
    products: [],
    transactions: [],
    campaigns: [],
    socialAccounts: [],
    team: [],
    goals: [],
    tasks: [],
    sales: [],
    notes: [],
    weeklyCalendar: [],
    calendarSettings: { startHour: 8, endHour: 20 },
    isCalendarCompleted: false,
    activityHistory: [],
    unlockedAchievements: {},
    rewardedAchievements: {},
    rewardedCalendarBlockIds: [],
    calendarSetupRewarded: false,
    businessKidsAcademy: createInitialAcademyProgress(),
  };
}

export function hasRealCompanyData(profile: CompanyProfile): boolean {
  return Boolean(
    profile.name.trim() ||
      profile.description?.trim() ||
      profile.productService.trim() ||
      profile.targetAudience.trim() ||
      profile.problemSolved.trim() ||
      profile.location.trim() ||
      profile.brand.slogan.trim() ||
      profile.brand.uploadedLogoUrl ||
      (profile.products && profile.products.length > 0) ||
      (profile.clients && profile.clients.length > 0) ||
      (profile.team && profile.team.length > 0) ||
      (profile.transactions && profile.transactions.length > 0) ||
      (profile.financials.averagePrice > 0 && profile.financials.expectedClients > 0)
  );
}

export function loadSavedProfile(): CompanyProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createFreshProfile();
    const parsed = JSON.parse(raw);
    return { ...createFreshProfile(), ...parsed };
  } catch {
    return createFreshProfile();
  }
}

export function saveProfile(profile: CompanyProfile): void {
  try {
    const updated = {
      ...profile,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save to localStorage', err);
  }
}

export function calculateProgressPercentage(profile: CompanyProfile): number {
  const items = [
    Boolean(profile.name.trim() && profile.productService.trim()),
    Boolean(profile.targetAudience.trim() && profile.location.trim()),
    Boolean(
      profile.brand.slogan.trim() ||
        profile.brand.uploadedLogoUrl ||
        profile.checklist.identity
    ),
    Boolean(profile.financials.averagePrice > 0 && profile.financials.expectedClients > 0),
    Boolean(profile.products && profile.products.length > 0),
    Boolean(
      profile.marketingChannels.length > 0 ||
        (profile.campaigns && profile.campaigns.length > 0)
    ),
  ];

  const completed = items.filter(Boolean).length;
  return Math.round((completed / items.length) * 100);
}

export function loadSavedNotes(): CompanyNote[] {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch {
    return [];
  }
}

export function saveNotes(notes: CompanyNote[]): void {
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error('Failed to save notes to localStorage', err);
  }
}
