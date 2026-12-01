import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Coins,
  GraduationCap,
  HelpCircle,
  Home,
  Lightbulb,
  LogIn,
  LogOut,
  Moon,
  MoreHorizontal,
  MoreVertical,
  Rocket,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Sun,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import {
  AppLanguage,
  AuthUser,
  CalendarTargetView,
  CompanyProfile,
  DeviceMode,
  ExperienceMode,
  ThemeMode,
} from '../types';
import { CALENDAR_TASK_BLOCKS } from '../data/calendarTasks';
import { KIDS_TOOL_GUIDES } from '../data/kidsModeContent';
import { t } from '../i18n/translations';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { StartBizLogo } from './StartBizLogo';
import { DynamicIcon } from './DynamicIcon';
import { formatAccountHandle } from '../utils/authClient';

export type WorkspaceViewId =
  | 'calendar_builder'
  | 'home'
  | 'store'
  | 'academy'
  | 'progress'
  | 'history'
  | 'tutorial'
  | 'tips'
  | 'settings'
  | CalendarTargetView;

interface WorkspaceShellProps {
  currentView: WorkspaceViewId;
  activeProfile: CompanyProfile;
  companiesCount: number;
  bizCoins: number;
  language: AppLanguage;
  theme: ThemeMode;
  deviceMode: DeviceMode;
  experienceMode: ExperienceMode;
  authUser?: AuthUser | null;
  activeTaskTitle?: string;
  isToolView: boolean;
  isGlobalTab: boolean;
  onNavigate: (view: WorkspaceViewId) => void;
  onToggleTheme: () => void;
  onToggleExperienceMode?: () => void;
  onOpenCompanySwitcher: () => void;
  onOpenLanding: () => void;
  onOpenAuth?: (mode: 'login' | 'register') => void;
  onLogout?: () => void;
  onBlockedNavAttempt?: () => void;
  children: React.ReactNode;
}

function getCompanyInitials(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return 'SB';
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export const WorkspaceShell: React.FC<WorkspaceShellProps> = ({
  currentView,
  activeProfile,
  companiesCount,
  bizCoins,
  language,
  theme,
  deviceMode,
  experienceMode,
  authUser,
  activeTaskTitle,
  isToolView,
  isGlobalTab,
  onNavigate,
  onToggleTheme,
  onToggleExperienceMode,
  onOpenCompanySwitcher,
  onOpenLanding,
  onOpenAuth,
  onLogout,
  onBlockedNavAttempt,
  children,
}) => {
  const strings = t(language);
  const isMobile = useIsMobileViewport(deviceMode);
  const isKidsMode = experienceMode === 'kids';
  const kidsToolGuide = isToolView
    ? KIDS_TOOL_GUIDES[currentView as CalendarTargetView]
    : undefined;
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const mobileMoreRef = useRef<HTMLDivElement | null>(null);

  const canLeaveBuilder = Boolean(activeProfile.isCalendarCompleted);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMoreOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
      if (
        mobileMoreRef.current &&
        !mobileMoreRef.current.contains(e.target as Node) &&
        !(e.target as HTMLElement | null)?.closest('[data-testid="mobile-nav-tab-more"]')
      ) {
        setMobileMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSafeNavigate = (target: WorkspaceViewId) => {
    setMobileMoreOpen(false);
    const requiresCompletedCalendar =
      target === 'home' || target === 'progress' || target === 'history';
    if (!canLeaveBuilder && requiresCompletedCalendar) {
      onBlockedNavAttempt?.();
      return;
    }
    onNavigate(target);
  };

  const sidebarLinks: {
    id: WorkspaceViewId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    testId: string;
  }[] = [
    { id: 'home', label: strings.navHome, icon: Home, testId: 'nav-tab-home' },
    {
      id: 'academy',
      label: strings.navAcademy,
      icon: GraduationCap,
      testId: 'nav-tab-academy',
    },
    {
      id: 'calendar_builder',
      label: strings.myCalendarTitle,
      icon: Calendar,
      testId: 'nav-tab-calendar',
    },
    {
      id: 'progress',
      label: strings.navProgress,
      icon: TrendingUp,
      testId: 'nav-tab-progress',
    },
    {
      id: 'store',
      label: 'Loja BizCoins',
      icon: ShoppingBag,
      testId: 'nav-tab-store',
    },
    {
      id: 'history',
      label: strings.navHistory,
      icon: Activity,
      testId: 'nav-tab-history',
    },
    { id: 'tips', label: strings.navTips, icon: Lightbulb, testId: 'nav-tab-tips' },
    {
      id: 'settings',
      label: strings.navSettings,
      icon: Settings,
      testId: 'nav-tab-settings',
    },
  ];

  const mobileNavTabs: {
    id: 'home' | 'calendar_builder' | 'progress' | 'academy';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'calendar_builder', label: 'Calendário', icon: Calendar },
    { id: 'progress', label: strings.navProgress, icon: TrendingUp },
    { id: 'academy', label: 'Aulas', icon: GraduationCap },
  ];

  const isSecondaryMoreView =
    currentView === 'store' ||
    currentView === 'history' ||
    currentView === 'tips' ||
    currentView === 'tutorial' ||
    currentView === 'settings';

  const quickSearchItems = useMemo(() => {
    const toolItems = CALENDAR_TASK_BLOCKS.map((blk) => ({
      id: blk.targetView as WorkspaceViewId,
      title: strings.taskTitles[blk.id] || blk.title,
      subtitle: strings.taskDescs[blk.id] || blk.shortDesc,
      iconName: blk.iconName,
      needsCalendar: false,
    }));
    const navItems: {
      id: WorkspaceViewId;
      title: string;
      subtitle: string;
      iconName: string;
      needsCalendar: boolean;
    }[] = [
      {
        id: 'home',
        title: strings.navHome,
        subtitle: strings.companyDataTitle,
        iconName: 'Building2',
        needsCalendar: true,
      },
      {
        id: 'academy',
        title: strings.navAcademy,
        subtitle: '15 aulas interativas de empreendedorismo',
        iconName: 'GraduationCap',
        needsCalendar: false,
      },
      {
        id: 'calendar_builder',
        title: strings.myCalendarTitle,
        subtitle: strings.weeklySchedule,
        iconName: 'Calendar',
        needsCalendar: false,
      },
      {
        id: 'progress',
        title: strings.navProgress,
        subtitle: strings.weeklyGoalsTitle,
        iconName: 'TrendingUp',
        needsCalendar: true,
      },
      {
        id: 'store',
        title: 'Loja BizCoins',
        subtitle: 'Dicas de negócio, identidades de marca e kits',
        iconName: 'ShoppingBag',
        needsCalendar: false,
      },
      {
        id: 'tutorial',
        title: strings.navTutorial,
        subtitle: strings.tutorialSubtitle,
        iconName: 'BookOpen',
        needsCalendar: false,
      },
      {
        id: 'tips',
        title: strings.navTips,
        subtitle: strings.tipsTitle,
        iconName: 'Lightbulb',
        needsCalendar: false,
      },
      {
        id: 'settings',
        title: strings.navSettings,
        subtitle: strings.settingsSubtitle,
        iconName: 'Settings',
        needsCalendar: false,
      },
    ];
    const all = [...toolItems, ...navItems];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return all.slice(0, 7);
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [searchQuery, strings]);

  const activeCompanyDisplayName = activeProfile.name.trim() || 'Nova Empresa';
  const companyInitials = getCompanyInitials(activeProfile.name || 'StartBiz');

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-950 dark:text-zinc-50 flex overflow-x-hidden transition-colors">
      {/* Desktop Left Graphite Sidebar (60-30-10 Neutrals + Single Emerald Accent) */}
      {!isMobile && (
        <aside className="print:hidden hidden lg:flex flex-col justify-between w-[240px] shrink-0 sticky top-0 h-screen bg-[#111113] text-zinc-100 border-r border-zinc-800/90 select-none z-30">
          <div className="flex flex-col flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
            {/* Logo */}
            <button
              type="button"
              onClick={() =>
                canLeaveBuilder ? onNavigate('home') : onOpenLanding()
              }
              className="px-2 py-0.5 text-left cursor-pointer"
              title="StartBiz"
            >
              <StartBizLogo size="md" theme="dark" showTagline={false} />
            </button>

            {/* Primary Navigation */}
            <nav className="space-y-1" aria-label="Main Navigation">
              {sidebarLinks.map((item) => {
                const Icon = item.icon;
                const isActive =
                  currentView === item.id ||
                  (item.id === 'home' && isToolView);
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={item.testId}
                    onClick={() => handleSafeNavigate(item.id)}
                    className={`w-full min-h-[40px] px-3 py-2 rounded-lg text-[13px] flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#10B981] text-[#032217] font-bold'
                        : 'text-zinc-400 font-medium hover:text-zinc-100 hover:bg-zinc-800/70'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#032217]' : 'text-zinc-500'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Company Card + Help + Auth */}
          <div className="p-3.5 space-y-2.5 border-t border-zinc-800/90">
            <div className="bg-[#18181B] border border-zinc-800 rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-[#10B981] shrink-0">
                  <Rocket className="w-3.5 h-3.5" />
                </div>
                <p className="text-xs font-semibold text-zinc-100 truncate">
                  {activeProfile.name.trim()
                    ? activeProfile.name
                    : 'Lança a tua empresa'}
                </p>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Gere projetos e alterna entre empresas num só espaço.
              </p>
              <button
                type="button"
                onClick={onOpenCompanySwitcher}
                className="w-full min-h-[36px] py-1.5 px-3 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {companiesCount > 1
                    ? `Empresas (${companiesCount})`
                    : strings.newBusiness}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            <button
              type="button"
              data-testid="nav-tab-tutorial"
              onClick={() => onNavigate('tutorial')}
              className={`w-full min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                currentView === 'tutorial'
                  ? 'bg-zinc-800 text-[#10B981]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/70'
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>{strings.navTutorial}</span>
            </button>

            {authUser ? (
              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-[#10B981] flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-100 truncate">
                      {formatAccountHandle(authUser.username)}
                    </p>
                    <p className="text-[10px] text-zinc-400 truncate">
                      Sessão guardada
                    </p>
                  </div>
                </div>
                {onLogout && (
                  <button
                    type="button"
                    data-testid="btn-sidebar-logout"
                    onClick={onLogout}
                    title="Terminar sessão"
                    aria-label="Terminar sessão"
                    className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              onOpenAuth && (
                <button
                  type="button"
                  data-testid="btn-sidebar-login"
                  onClick={() => onOpenAuth('login')}
                  className="w-full min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700/80 text-xs font-semibold text-zinc-100 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Iniciar Sessão / Criar Conta</span>
                </button>
              )
            )}
          </div>
        </aside>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Bar */}
        <header
          className={`print:hidden sticky top-0 z-30 bg-white/95 dark:bg-[#09090B]/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center ${
            isMobile ? 'h-13' : 'h-15'
          }`}
        >
          <div
            className={`w-full mx-auto flex items-center justify-between ${
              isMobile
                ? 'max-w-md px-4 gap-2'
                : 'max-w-[1440px] px-4 sm:px-6 lg:px-8 gap-3'
            }`}
          >
            {/* Left: Mobile Logo (+ Back button when inside tool) / Desktop Search */}
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {isMobile && isToolView && (
                <button
                  id="btn-back-to-home"
                  type="button"
                  onClick={() => handleSafeNavigate('home')}
                  aria-label={strings.backToHome}
                  title={strings.backToHome}
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-zinc-700 dark:text-zinc-200 flex items-center justify-center shrink-0 cursor-pointer transition-colors hover:border-[#047857] dark:hover:border-[#10B981]"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  canLeaveBuilder ? onNavigate('home') : onOpenLanding()
                }
                className={`${
                  isMobile ? 'flex min-h-[44px]' : 'flex lg:hidden'
                } items-center cursor-pointer shrink-0`}
                title={strings.navHome}
              >
                <StartBizLogo size="sm" theme="auto" showTagline={false} />
              </button>

              {!isMobile && isToolView && activeTaskTitle ? (
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleSafeNavigate('home')}
                    className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer whitespace-nowrap"
                  >
                    <span>{strings.navHome}</span>
                  </button>
                  <span
                    className="text-zinc-300 dark:text-zinc-700 hidden sm:inline shrink-0"
                    aria-hidden="true"
                  >
                    /
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate">
                    {activeTaskTitle}
                  </span>
                </div>
              ) : !isMobile ? (
                <div
                  ref={searchContainerRef}
                  className="relative max-w-md w-full hidden sm:block"
                >
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    placeholder="Pesquisar tarefas, ferramentas, recursos..."
                    aria-label="Pesquisar tarefas e ferramentas"
                    className="w-full h-9 pl-9 pr-14 rounded-lg bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-emerald-600 dark:focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                  <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#111113] text-[10px] font-mono text-zinc-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                    ⌘K
                  </kbd>

                  {searchOpen && (
                    <div className="absolute left-0 right-0 top-11 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-[0_14px_34px_rgba(0,0,0,0.12)] p-1.5 z-50 max-h-80 overflow-y-auto space-y-0.5">
                      {quickSearchItems.length === 0 ? (
                        <p className="text-xs text-zinc-400 px-3 py-4 text-center">
                          Sem resultados encontrados.
                        </p>
                      ) : (
                        quickSearchItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery('');
                              handleSafeNavigate(item.id);
                            }}
                            className="w-full px-2.5 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center gap-3 text-left cursor-pointer transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-[#047857] dark:text-[#10B981] flex items-center justify-center shrink-0">
                              <DynamicIcon name={item.iconName} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                                {item.subtitle}
                              </p>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              ) : null}
            </div>

            {/* Right Controls */}
            {isMobile ? (
              <div ref={mobileMoreRef} className="relative flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  data-testid="btn-mobile-company-switcher"
                  onClick={onOpenCompanySwitcher}
                  className="min-h-[44px] max-w-[148px] pl-1.5 pr-2.5 py-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  title="Trocar ou gerir empresa"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] font-bold text-[10px] flex items-center justify-center shrink-0">
                    {companyInitials}
                  </span>
                  <span className="truncate">{activeCompanyDisplayName}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                </button>

                <button
                  type="button"
                  data-testid="btn-mobile-more-menu"
                  onClick={() => setMobileMoreOpen((prev) => !prev)}
                  aria-label="Mais opções"
                  aria-expanded={mobileMoreOpen}
                  className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    mobileMoreOpen
                      ? 'bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] border-transparent'
                      : 'bg-white dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  {mobileMoreOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <MoreVertical className="w-5 h-5" />
                  )}
                </button>

                {mobileMoreOpen && (
                  <div
                    data-testid="mobile-more-menu-panel"
                    className="fixed right-4 top-14 w-68 max-w-[calc(100vw-32px)] max-h-[calc(100vh-88px)] overflow-y-auto rounded-2xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 shadow-[0_18px_40px_rgba(0,0,0,0.18)] p-2 z-50 space-y-1"
                  >
                    <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                        {activeCompanyDisplayName}
                      </span>
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums shrink-0">
                        {bizCoins} BizCoins
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSafeNavigate('store')}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center justify-between gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <ShoppingBag className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>Loja BizCoins</span>
                      </span>
                      <span className="text-[11px] text-zinc-400 tabular-nums">{bizCoins}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSafeNavigate('history')}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                    >
                      <Activity className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                      <span>{strings.navHistory}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSafeNavigate('tips')}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                    >
                      <Lightbulb className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                      <span>{strings.navTips}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSafeNavigate('tutorial')}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                      <span>{strings.navTutorial}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSafeNavigate('settings')}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                    >
                      <Settings className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                      <span>{strings.navSettings}</span>
                    </button>

                    <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />

                    <button
                      type="button"
                      onClick={() => {
                        setMobileMoreOpen(false);
                        onOpenCompanySwitcher();
                      }}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                    >
                      <Rocket className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" />
                      <span>
                        {companiesCount > 1
                          ? `Gerir Empresas (${companiesCount})`
                          : 'Gerir / Nova Empresa'}
                      </span>
                    </button>

                    {onToggleExperienceMode && (
                      <button
                        type="button"
                        data-testid="btn-shell-experience-mode"
                        onClick={() => {
                          setMobileMoreOpen(false);
                          onToggleExperienceMode();
                        }}
                        className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center justify-between gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>Modo Kids</span>
                        </span>
                        <span className="text-[11px] font-bold text-[#047857] dark:text-[#10B981]">
                          {isKidsMode ? 'Ativo' : 'Desativado'}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setMobileMoreOpen(false);
                        onToggleTheme();
                      }}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 flex items-center gap-2.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                    >
                      {theme === 'dark' ? (
                        <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                      ) : (
                        <Moon className="w-4 h-4 text-zinc-600 shrink-0" />
                      )}
                      <span>
                        {theme === 'dark' ? strings.themeLight : strings.themeDark}
                      </span>
                    </button>

                    {authUser && onLogout ? (
                      <button
                        type="button"
                        data-testid="btn-header-logout-workspace"
                        onClick={() => {
                          setMobileMoreOpen(false);
                          onLogout();
                        }}
                        className="w-full min-h-[44px] px-3 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-500/10 flex items-center gap-2.5 text-left text-xs font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 shrink-0" />
                        <span>Terminar sessão ({formatAccountHandle(authUser.username)})</span>
                      </button>
                    ) : (
                      onOpenAuth && (
                        <button
                          type="button"
                          data-testid="btn-header-login-workspace"
                          onClick={() => {
                            setMobileMoreOpen(false);
                            onOpenAuth('login');
                          }}
                          className="w-full min-h-[44px] px-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 flex items-center gap-2.5 text-left text-xs font-bold text-[#047857] dark:text-[#10B981] cursor-pointer"
                        >
                          <LogIn className="w-4 h-4 shrink-0" />
                          <span>Iniciar Sessão / Criar Conta</span>
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  data-testid="btn-header-bizcoins"
                  onClick={() => onNavigate('store')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                    currentView === 'store'
                      ? 'bg-amber-500 text-zinc-950 border-amber-500'
                      : 'bg-white dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-100 hover:border-amber-400'
                  }`}
                  title="Abrir Loja StartBiz (BizCoins)"
                >
                  <Coins className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{bizCoins}</span>
                  <span className="hidden sm:inline text-zinc-500 dark:text-zinc-400 font-medium">
                    BizCoins
                  </span>
                </button>

                {onToggleExperienceMode && (
                  <button
                    type="button"
                    data-testid="btn-shell-experience-mode"
                    onClick={onToggleExperienceMode}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isKidsMode
                        ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#10B981] dark:text-[#032217] dark:border-[#10B981]'
                        : 'bg-white dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                    title={
                      isKidsMode
                        ? 'Versão Kids ativa (explicações simples e exemplos divertidos)'
                        : 'Ativar Versão Kids'
                    }
                  >
                    <Sparkles
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isKidsMode ? 'text-amber-300 dark:text-[#032217]' : 'text-[#047857] dark:text-[#10B981]'
                      }`}
                    />
                    <span className="hidden sm:inline">
                      {isKidsMode ? 'Versão Kids' : 'Modo Kids'}
                    </span>
                  </button>
                )}

                {isToolView ? (
                  <button
                    id="btn-back-to-home"
                    type="button"
                    onClick={() => handleSafeNavigate('home')}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#047857] hover:bg-[#065F46] dark:bg-[#10B981] dark:hover:bg-[#34D399] text-white dark:text-[#032217] font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                    <span>{strings.backToHome}</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      aria-label={
                        theme === 'dark' ? strings.themeLight : strings.themeDark
                      }
                      title={
                        theme === 'dark' ? strings.themeLight : strings.themeDark
                      }
                      className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-600 dark:text-zinc-300 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      {theme === 'dark' ? (
                        <Sun className="w-4 h-4 text-amber-400" />
                      ) : (
                        <Moon className="w-4 h-4 text-zinc-600" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={onOpenCompanySwitcher}
                      className="min-h-[36px] pl-1.5 pr-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shrink-0"
                      title="Trocar ou criar empresa"
                    >
                      <span className="w-6 h-6 rounded-md bg-[#047857] dark:bg-[#10B981] text-white dark:text-[#032217] font-bold text-[10px] flex items-center justify-center shrink-0">
                        {companyInitials}
                      </span>
                      <span className="truncate max-w-[100px] sm:max-w-[150px]">
                        {activeCompanyDisplayName}
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    </button>

                    {authUser && onLogout ? (
                      <button
                        type="button"
                        data-testid="btn-header-logout-workspace"
                        onClick={onLogout}
                        title={`Terminar sessão (${formatAccountHandle(authUser.username)})`}
                        aria-label="Terminar sessão"
                        className="h-9 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-rose-400 text-zinc-600 dark:text-zinc-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span className="hidden xl:inline">Sair</span>
                      </button>
                    ) : (
                      onOpenAuth && (
                        <button
                          type="button"
                          data-testid="btn-header-login-workspace"
                          onClick={() => onOpenAuth('login')}
                          title="Iniciar sessão ou criar conta"
                          className="h-9 px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-800 dark:text-zinc-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <LogIn className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" />
                          <span className="hidden md:inline">Entrar</span>
                        </button>
                      )
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Main View Outlet */}
        <main className={`relative z-10 flex-1 w-full ${isMobile ? 'pb-24' : 'pb-12'}`}>
          {isKidsMode && kidsToolGuide && (
            <div
              data-testid="kids-tool-guide"
              className={`print:hidden mx-auto px-4 sm:px-6 lg:px-8 pt-5 ${
                isMobile ? 'max-w-md' : 'max-w-[1440px]'
              }`}
            >
              <div className="bg-white dark:bg-[#111113] rounded-xl border border-emerald-200 dark:border-emerald-500/35 p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">
                <img
                  src="/assets/aistudio/mascot_fox.webp"
                  alt="Mascote Versão Kids"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-12 h-12 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 object-contain p-1 shrink-0"
                />
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[#047857] dark:text-[#34D399] text-[11px] font-semibold">
                      Versão Kids
                    </span>
                    <h2 className="text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50">
                      {kidsToolGuide.title}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {kidsToolGuide.simpleExplanation}
                  </p>
                  <p className="text-xs font-medium text-amber-700 dark:text-amber-300 leading-relaxed">
                    {kidsToolGuide.funnyExample}
                  </p>
                  <p className="text-[11px] font-semibold text-[#047857] dark:text-[#34D399]">
                    Próximo passo: {kidsToolGuide.quickStep}
                  </p>
                </div>
              </div>
            </div>
          )}
          {children}
        </main>

        {/* Mobile Bottom Navigation (5 ergonomic tabs) */}
        {isMobile && (isGlobalTab || currentView === 'calendar_builder') && (
          <nav
            aria-label="Mobile Navigation"
            className="print:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#111113]/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800"
          >
            <div className="max-w-md mx-auto grid grid-cols-5 h-16 px-1.5">
              {mobileNavTabs.map((tab) => {
                const Icon = tab.icon;
                const active = currentView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-testid={`mobile-nav-tab-${tab.id}`}
                    onClick={() => handleSafeNavigate(tab.id)}
                    className={`min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                      active
                        ? 'text-[#047857] dark:text-[#10B981]'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span className="text-[10px] font-semibold leading-none truncate max-w-full px-0.5">
                      {tab.label}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                data-testid="mobile-nav-tab-more"
                onClick={() => setMobileMoreOpen((prev) => !prev)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                  isSecondaryMoreView || mobileMoreOpen
                    ? 'text-[#047857] dark:text-[#10B981]'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <MoreHorizontal className="w-5 h-5 shrink-0" />
                <span className="text-[10px] font-semibold leading-none truncate max-w-full px-0.5">
                  Mais
                </span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
};
