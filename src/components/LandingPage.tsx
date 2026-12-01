import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  FileText,
  GraduationCap,
  Layers,
  Lightbulb,
  LogIn,
  LogOut,
  Monitor,
  MoreVertical,
  Palette,
  Presentation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  User,
  UserPlus,
  X,
  Zap,
} from 'lucide-react';
import {
  AppLanguage,
  AuthUser,
  CompanyProfile,
  DeviceMode,
  ExperienceMode,
} from '../types';
import { StartBizLogo } from './StartBizLogo';
import { t } from '../i18n/translations';
import { InstantStartPanel } from './InstantStartPanel';
import { InstantCompanyPreview } from '../utils/instantStarter';
import { formatAccountHandle } from '../utils/authClient';

interface LandingPageProps {
  profile: CompanyProfile;
  deviceMode: DeviceMode;
  experienceMode: ExperienceMode;
  language: AppLanguage;
  authUser?: AuthUser | null;
  onSelectDeviceMode: (mode: DeviceMode) => void;
  onSelectExperienceMode: (mode: ExperienceMode) => void;
  onStartNewBusiness: () => void;
  onStartKidsBusiness: () => void;
  onContinueExisting?: () => void;
  onOpenAuth?: (mode: 'login' | 'register') => void;
  onLogout?: () => void;
  onOpenAcademy?: () => void;
  onOpenTutorial?: () => void;
  onOpenTips?: () => void;
  onLaunchInstantCompany?: (
    preview: InstantCompanyPreview,
    targetView?: 'home' | 'brand'
  ) => void;
}

type NavSectionId =
  | 'hero-intro'
  | 'como-funciona'
  | 'comeca-em-1-minuto'
  | 'servicos'
  | 'novidades'
  | 'recursos';

export const LandingPage: React.FC<LandingPageProps> = ({
  profile,
  deviceMode,
  experienceMode,
  language,
  authUser,
  onSelectDeviceMode,
  onSelectExperienceMode,
  onStartNewBusiness,
  onStartKidsBusiness,
  onContinueExisting,
  onOpenAuth,
  onLogout,
  onOpenAcademy,
  onOpenTutorial,
  onOpenTips,
  onLaunchInstantCompany,
}) => {
  const strings = t(language);
  const isKidsMode = experienceMode === 'kids';
  const [activeNav, setActiveNav] = useState<NavSectionId>('hero-intro');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bgImageFailed, setBgImageFailed] = useState(false);
  const [isMockupNewsOpen, setIsMockupNewsOpen] = useState(false);
  const [showHeroPrefs, setShowHeroPrefs] = useState(false);
  const [showHeroSubtitleMore, setShowHeroSubtitleMore] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) =>
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  const toggleCard = (key: string) =>
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));

  const hasSavedCalendar = Boolean(
    profile.isCalendarCompleted &&
      profile.weeklyCalendar &&
      profile.weeklyCalendar.length > 0
  );

  const scrollToSection = (sectionId: NavSectionId) => {
    setActiveNav(sectionId);
    setMobileMenuOpen(false);
    if (sectionId !== 'hero-intro') {
      setExpandedSections((prev) => ({ ...prev, [sectionId]: true }));
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSignInAction = () => {
    setMobileMenuOpen(false);
    if (authUser && onContinueExisting) {
      onContinueExisting();
      return;
    }
    if (onOpenAuth) {
      onOpenAuth('login');
      return;
    }
    if (hasSavedCalendar && onContinueExisting) {
      onContinueExisting();
      return;
    }
    onStartNewBusiness();
  };

  const handleCreateAccountAction = () => {
    setMobileMenuOpen(false);
    if (onOpenAuth) {
      onOpenAuth('register');
      return;
    }
    onStartNewBusiness();
  };

  const navItems: { id: NavSectionId; label: string }[] = [
    { id: 'hero-intro', label: strings.navIntroStart },
    { id: 'como-funciona', label: strings.navIntroHow },
    { id: 'comeca-em-1-minuto', label: 'Começa em 1 minuto' },
    { id: 'servicos', label: strings.navIntroServices },
    { id: 'novidades', label: 'Novidades' },
    { id: 'recursos', label: strings.navIntroResources },
  ];

  return (
    <div className="w-full min-h-screen bg-[#090E14] text-white flex flex-col overflow-x-hidden selection:bg-[#3EE984] selection:text-[#07130C]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-14 md:h-[72px] bg-[#090E14]/95 backdrop-blur-md border-b border-white/[0.07]">
        <div className="max-w-[1380px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('hero-intro')}
            className="min-h-[44px] flex items-center shrink-0 cursor-pointer text-left"
            aria-label="StartBiz"
          >
            <StartBizLogo size="md" theme="dark" showTagline={false} />
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-7 lg:gap-9"
            aria-label="Navegação Principal"
          >
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#3EE984]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {authUser ? (
              <>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/15 text-xs font-bold text-[#3EE984] whitespace-nowrap shrink-0">
                  <User className="w-3.5 h-3.5" />
                  <span>{formatAccountHandle(authUser.username)}</span>
                </span>
                <button
                  type="button"
                  data-testid="btn-header-continue-auth"
                  onClick={() => onContinueExisting?.()}
                  className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[40px] px-4 sm:px-5 py-2 rounded-full bg-[#3EE984] hover:bg-[#32d976] text-[#07130C] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Retomar Conta
                </button>
                {onLogout && (
                  <button
                    type="button"
                    data-testid="btn-header-logout"
                    onClick={onLogout}
                    className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-white/25 hover:border-rose-400 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sair</span>
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  data-testid="btn-header-login"
                  onClick={handleSignInAction}
                  className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full border border-white/25 hover:border-[#3EE984] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Iniciar Sessão</span>
                </button>
                <button
                  type="button"
                  data-testid="btn-header-register"
                  onClick={handleCreateAccountAction}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-4 sm:px-6 py-2 rounded-full bg-[#3EE984] hover:bg-[#32d976] text-[#07130C] text-xs sm:text-sm font-bold transition-colors shadow-[0_4px_18px_rgba(62,233,132,0.25)] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Criar Conta</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Mais opções"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MoreVertical className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0D141D] border-b border-white/10 px-4 py-4 space-y-2 shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activeNav === item.id
                    ? 'bg-[#3EE984]/15 text-[#3EE984]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              {authUser ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onContinueExisting?.();
                    }}
                    className="w-full px-4 py-2.5 rounded-full bg-[#3EE984] text-[#07130C] text-sm font-bold text-center cursor-pointer"
                  >
                    Retomar ({formatAccountHandle(authUser.username)})
                  </button>
                  {onLogout && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onLogout();
                      }}
                      className="w-full px-4 py-2.5 rounded-full border border-white/25 text-white text-sm font-semibold text-center cursor-pointer"
                    >
                      Terminar Sessão
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleSignInAction}
                  className="w-full px-4 py-2.5 rounded-full border border-white/25 text-white text-sm font-semibold text-center cursor-pointer"
                >
                  Iniciar Sessão
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="hero-intro"
        className="relative min-h-[calc(100vh-72px)] flex items-center overflow-hidden bg-[#090E14]"
      >
        {/* Background Desk Photography */}
        {!bgImageFailed ? (
          <img
            src="/assets/aistudio/landing_hero.webp"
            alt="Mesa de trabalho com esboços de estratégia empresarial e computador portátil"
            referrerPolicy="no-referrer"
            decoding="async"
            fetchPriority="high"
            onError={() => setBgImageFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-right lg:object-[75%_center] select-none pointer-events-none"
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#090E14] via-[#101C28] to-[#0B1612]"
            aria-hidden="true"
          />
        )}

        {/* Measured Contrast Scrims (guarantees >7:1 legibility on left copy while preserving sketch photography on right) */}
        <div
          className="absolute inset-0 pointer-events-none hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, #090E14 0%, #090E14 31%, rgba(9,14,20,0.93) 44%, rgba(9,14,20,0.60) 62%, rgba(9,14,20,0.16) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,14,20,0.92) 0%, rgba(9,14,20,0.84) 55%, rgba(9,14,20,0.95) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,14,20,0.50) 0%, transparent 18%, transparent 84%, #090E14 100%)',
          }}
          aria-hidden="true"
        />

        {/* Hero Foreground Container */}
        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
          <div className="max-w-[580px] space-y-6">
            {/* Large Brand Lockup */}
            <div>
              <StartBizLogo size="lg" theme="dark" showTagline={false} />
            </div>

            {/* Hero Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-[46px] lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-white text-balance">
                {strings.heroTitleLine1}{' '}
                <span className="text-[#3EE984] block sm:inline">
                  {strings.heroTitleHighlight}
                </span>
              </h1>

              <div className="space-y-2 max-w-[490px]">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {isKidsMode
                    ? 'Versão Kids ativa — empreendedorismo simples e divertido passo a passo.'
                    : 'Cria, organiza e acompanha a tua empresa num único espaço.'}
                </p>
                {showHeroSubtitleMore && (
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-white/[0.04] border border-white/10 rounded-xl p-3">
                    {isKidsMode
                      ? 'Imagina abrir uma loja de «Gelados que Não Derretem» ou «Socorro das Meias Perdidas» — planeias a semana, escolhes as cores e vês o teu lucro crescer!'
                      : strings.heroSubtitle}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setShowHeroSubtitleMore((prev) => !prev)}
                  aria-expanded={showHeroSubtitleMore}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3EE984] hover:underline cursor-pointer"
                >
                  <span>{showHeroSubtitleMore ? 'Ocultar detalhe' : 'Saiba mais'}</span>
                  {showHeroSubtitleMore ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Compact Device Format & Language Style Drawer */}
            <div className="pt-1 space-y-2.5">
              <button
                type="button"
                onClick={() => setShowHeroPrefs((prev) => !prev)}
                aria-expanded={showHeroPrefs}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
              >
                {deviceMode === 'desktop' ? (
                  <Monitor className="w-3.5 h-3.5 text-[#3EE984]" />
                ) : (
                  <Smartphone className="w-3.5 h-3.5 text-[#3EE984]" />
                )}
                <span>
                  {deviceMode === 'desktop' ? strings.desktop : strings.mobile} ·{' '}
                  {isKidsMode ? 'Versão Kids' : 'Modo Normal'}
                </span>
                <span className="text-[#3EE984] inline-flex items-center gap-0.5 ml-1">
                  <span>{showHeroPrefs ? 'Fechar' : 'Alterar'}</span>
                  {showHeroPrefs ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {showHeroPrefs && (
                <div className="p-3.5 rounded-2xl bg-[#0D141D]/95 border border-white/15 flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-400 mr-1">
                      {strings.deviceQuestion}
                    </span>
                    <div className="inline-flex items-center p-1 rounded-full bg-white/[0.06] border border-white/10">
                      <button
                        type="button"
                        data-testid="btn-device-desktop"
                        onClick={() => onSelectDeviceMode('desktop')}
                        className={`min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          deviceMode === 'desktop'
                            ? 'bg-[#3EE984] text-[#07130C] font-bold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <Monitor className="w-3.5 h-3.5 shrink-0" />
                        <span>{strings.desktop}</span>
                      </button>
                      <button
                        type="button"
                        data-testid="btn-device-mobile"
                        onClick={() => onSelectDeviceMode('mobile')}
                        className={`min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          deviceMode === 'mobile'
                            ? 'bg-[#3EE984] text-[#07130C] font-bold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <Smartphone className="w-3.5 h-3.5 shrink-0" />
                        <span>{strings.mobile}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-400 mr-1">
                      Estilo de linguagem:
                    </span>
                    <div className="inline-flex items-center p-1 rounded-full bg-white/[0.06] border border-white/10">
                      <button
                        type="button"
                        data-testid="btn-experience-standard"
                        onClick={() => onSelectExperienceMode('standard')}
                        className={`min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          !isKidsMode
                            ? 'bg-white text-[#090E14] font-bold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Modo Normal
                      </button>
                      <button
                        type="button"
                        data-testid="btn-experience-kids"
                        onClick={() => onSelectExperienceMode('kids')}
                        className={`min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          isKidsMode
                            ? 'bg-[#FACC15] text-[#091530] font-extrabold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>Versão Kids</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Primary CTA Row */}
            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              {authUser ? (
                <button
                  type="button"
                  onClick={onContinueExisting || onStartNewBusiness}
                  className="min-h-[52px] w-full sm:w-auto justify-center px-7 py-3.5 rounded-full bg-[#3EE984] hover:bg-[#32d976] active:scale-[0.99] text-[#07130C] font-extrabold text-base shadow-[0_12px_32px_rgba(62,233,132,0.28)] transition-all duration-150 inline-flex items-center gap-2.5 cursor-pointer group whitespace-nowrap shrink-0"
                >
                  <span>Retomar Sessão ({formatAccountHandle(authUser.username)})</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    data-testid="btn-hero-register"
                    onClick={handleCreateAccountAction}
                    className="min-h-[52px] w-full sm:w-auto justify-center px-7 py-3.5 rounded-full bg-[#3EE984] hover:bg-[#32d976] active:scale-[0.99] text-[#07130C] font-extrabold text-base shadow-[0_12px_32px_rgba(62,233,132,0.28)] transition-all duration-150 inline-flex items-center gap-2.5 cursor-pointer group whitespace-nowrap shrink-0"
                  >
                    <UserPlus className="w-5 h-5 shrink-0" />
                    <span>Criar Conta Nova</span>
                    <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 transition-transform shrink-0" />
                  </button>

                  <button
                    type="button"
                    data-testid="btn-hero-login"
                    onClick={handleSignInAction}
                    className="min-h-[48px] sm:min-h-[52px] w-full sm:w-auto justify-center px-6 py-3 rounded-full border border-white/25 hover:border-[#3EE984] bg-white/[0.06] hover:bg-white/[0.12] text-white font-extrabold text-sm sm:text-base transition-all duration-150 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <LogIn className="w-4 h-4 text-[#3EE984] shrink-0" />
                    <span>Iniciar Sessão</span>
                  </button>
                </>
              )}

              <button
                type="button"
                data-testid="btn-start-kids-mode"
                onClick={onStartKidsBusiness}
                className="min-h-[48px] sm:min-h-[52px] w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-[#FACC15] hover:bg-[#eab308] active:scale-[0.99] text-[#091530] font-extrabold text-sm sm:text-base shadow-[0_10px_28px_rgba(250,204,21,0.25)] transition-all duration-150 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Iniciar Versão Kids</span>
              </button>

              <button
                id="btn-start-your-own-business"
                type="button"
                onClick={onStartNewBusiness}
                className="min-h-[48px] w-full sm:w-auto justify-center px-5 py-3 rounded-full border border-white/20 hover:border-[#3EE984] bg-white/[0.04] hover:bg-white/[0.08] text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 text-[#3EE984] shrink-0" />
                <span>
                  {hasSavedCalendar && authUser
                    ? `${strings.continueBusiness}${profile.name.trim() ? ` · ${profile.name}` : ''}`
                    : 'Explorar sem conta'}
                </span>
              </button>

              {onOpenAcademy && (
                <button
                  type="button"
                  data-testid="btn-open-academy-landing"
                  onClick={onOpenAcademy}
                  className="min-h-[48px] w-full sm:w-auto justify-center px-5 py-3 rounded-full border border-purple-400/60 hover:border-[#FACC15] bg-[#7C3AED]/85 hover:bg-[#6D28D9] text-sm font-bold text-white inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shadow-[0_8px_22px_rgba(124,58,237,0.3)]"
                >
                  <GraduationCap className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>{strings.navAcademy}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Como Funciona (Minimizado por defeito — clica para ver os 3 passos) */}
      <section
        id="como-funciona"
        className="border-t border-white/[0.07] bg-[#0B1118] py-8 sm:py-10 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto space-y-5">
          <button
            type="button"
            onClick={() => toggleSection('como-funciona')}
            aria-expanded={Boolean(expandedSections['como-funciona'])}
            className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer group"
          >
            <div className="border-l-4 border-[#3EE984] pl-3.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#3EE984]">
                {strings.navIntroHow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
                {isKidsMode
                  ? '3 passos simples para criar a tua primeira empresa'
                  : 'Do primeiro bloco no calendário ao lançamento do teu negócio'}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] group-hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-[#3EE984] shrink-0 self-start sm:self-auto">
              <span>{expandedSections['como-funciona'] ? 'Minimizar' : 'Saiba mais'}</span>
              {expandedSections['como-funciona'] ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          {expandedSections['como-funciona'] && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {(isKidsMode
                ? [
                    {
                      num: '01.',
                      title: 'Monta a semana como um puzzle',
                      desc: 'Arrasta blocos coloridos para os dias e horas da tua semana. Ex.: Segunda às 10h pões «Marca» para inventar o nome das tuas Tostas Cósmicas!',
                      icon: Calendar,
                    },
                    {
                      num: '02.',
                      title: 'Constrói com exemplos engraçados',
                      desc: 'Em cada secção explicamos tudo passo a passo: quantos limões precisas em Stock, que preço cobrar sem ter prejuízo e quem vai desenhar o logótipo.',
                      icon: Layers,
                    },
                    {
                      num: '03.',
                      title: 'Vê o lucro no mealheiro e aprende na Estrada',
                      desc: 'Regista as tuas primeiras vendas no painel e entra na Estrada das 15 Aulas Business Kids para ganhar medalhas e certificado!',
                      icon: TrendingUp,
                    },
                  ]
                : [
                    {
                      num: '01.',
                      title: 'Monta o teu calendário semanal',
                      desc: 'Arrasta blocos essenciais — Identidade, Marca, Finanças, Stock e Clientes — para os teus horários reais de trabalho.',
                      icon: Calendar,
                    },
                    {
                      num: '02.',
                      title: 'Constrói cada departamento',
                      desc: 'Clica num bloco da agenda para definir logótipo, preços, stock, campanhas de marketing, equipa e website.',
                      icon: Layers,
                    },
                    {
                      num: '03.',
                      title: 'Mede lucros e exporta tudo',
                      desc: 'Regista vendas reais no Centro de Comando, acompanha metas semanais e descarrega o Plano, PNGs e Pitch Deck .pptx.',
                      icon: TrendingUp,
                    },
                  ]
              ).map((step) => {
                const Icon = step.icon;
                const isCardOpen = Boolean(expandedCards[`step-${step.num}`]);
                return (
                  <div
                    key={step.num}
                    className="bg-[#101822] border border-white/[0.08] rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#3EE984] tabular-nums">
                        {step.num}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#3EE984]/10 border border-[#3EE984]/30 flex items-center justify-center text-[#3EE984]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-white">{step.title}</h3>
                    {isCardOpen && (
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {step.desc}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleCard(`step-${step.num}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#3EE984] hover:underline cursor-pointer"
                    >
                      <span>{isCardOpen ? 'Ocultar detalhe' : 'Saiba mais'}</span>
                      {isCardOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 1.5: Começa em 1 minuto (Aba dedicada abaixo do Como Funciona) */}
      {onLaunchInstantCompany && (
        <section
          id="comeca-em-1-minuto"
          className="border-t border-white/[0.07] bg-[#090E14] py-8 sm:py-10 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-[1280px] mx-auto rounded-2xl border border-[#3EE984]/40 bg-gradient-to-r from-[#0B1713] via-[#0D171A] to-[#0E1520] p-5 sm:p-7 space-y-5 shadow-[0_12px_36px_rgba(62,233,132,0.08)]">
            <button
              type="button"
              data-testid="btn-toggle-comeca-1-minuto"
              onClick={() => toggleSection('comeca-em-1-minuto')}
              aria-expanded={Boolean(expandedSections['comeca-em-1-minuto'])}
              className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <div className="border-l-4 border-[#3EE984] pl-3.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#3EE984] inline-flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  <span>Entrada Rápida · Sem Conta Obrigatória</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
                  Começa em 1 minuto
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3EE984] group-hover:bg-[#52F094] text-xs sm:text-sm font-extrabold text-[#07130C] shrink-0 self-start sm:self-auto transition-colors shadow-[0_6px_20px_rgba(62,233,132,0.22)]">
                <span>
                  {expandedSections['comeca-em-1-minuto'] ? 'Minimizar' : 'Abrir gerador'}
                </span>
                {expandedSections['comeca-em-1-minuto'] ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </span>
            </button>

            {expandedSections['comeca-em-1-minuto'] && (
              <div className="pt-2 max-w-[780px]">
                <InstantStartPanel
                  language={language}
                  onLaunchCompany={onLaunchInstantCompany}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Section 2: Serviços / Ferramentas (Minimizado por defeito) */}
      <section
        id="servicos"
        className="border-t border-white/[0.07] bg-[#090E14] py-8 sm:py-10 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => toggleSection('servicos')}
              aria-expanded={Boolean(expandedSections['servicos'])}
              className="text-left cursor-pointer group flex-1 border-l-4 border-[#3EE984]/70 pl-3.5"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#3EE984]">
                {strings.navIntroServices}
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2 mt-1">
                <span>Tudo o que uma empresa precisa num só espaço</span>
                {expandedSections['servicos'] ? (
                  <ChevronUp className="w-5 h-5 text-[#3EE984] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#3EE984] shrink-0" />
                )}
              </h2>
            </button>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleSection('servicos')}
                className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-[#3EE984] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{expandedSections['servicos'] ? 'Minimizar' : 'Ver ferramentas'}</span>
                {expandedSections['servicos'] ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={onStartNewBusiness}
                className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-[#3EE984] hover:text-[#07130C] border border-white/15 text-xs font-bold text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>{strings.startNowBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {expandedSections['servicos'] && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2">
              <div className="lg:col-span-2 bg-[#101822] border border-white/[0.08] rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#3EE984]/10 border border-[#3EE984]/35 flex items-center justify-center text-[#3EE984]">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Centro de Comando, Finanças Reais e Stock Integrado
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Simula o ponto de equilíbrio, regista vendas com dedução automática de inventário, acompanha receitas e despesas reais e visualiza gráficos claros do crescimento mensal da tua empresa.
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 border-t border-white/[0.07] text-xs text-slate-300">
                  <div>
                    <span className="block font-bold text-white">Vendas &amp; Stock</span>
                    <span className="text-slate-400">Atualização automática</span>
                  </div>
                  <div>
                    <span className="block font-bold text-white">Fluxo de Caixa</span>
                    <span className="text-slate-400">Receitas vs. despesas</span>
                  </div>
                  <div>
                    <span className="block font-bold text-white">Multi-Empresa</span>
                    <span className="text-slate-400">Vários projetos no mesmo sítio</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#101822] border border-white/[0.08] rounded-2xl p-6 space-y-4">
                {[
                  {
                    icon: Palette,
                    title: 'Identidade & Marca',
                    desc: 'Cria logótipo, paleta de cores, cartão de visita e exporta em PNG.',
                  },
                  {
                    icon: FileText,
                    title: 'Plano & Auditoria',
                    desc: 'Diagnóstico de riscos do modelo de negócio e plano executivo imprimível.',
                  },
                  {
                    icon: Presentation,
                    title: 'Apresentação Pitch .pptx',
                    desc: 'Gera slides profissionais prontos para apresentar a parceiros ou investidores.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 pb-3.5 last:pb-0 border-b last:border-b-0 border-white/[0.07]"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#3EE984] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 2.5: Novidades da StartBiz (Minimizado por defeito) */}
      <section
        id="novidades"
        className="border-t border-white/[0.07] bg-[#0B1118] py-8 sm:py-10 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => toggleSection('novidades')}
              aria-expanded={Boolean(expandedSections['novidades'])}
              className="text-left cursor-pointer flex-1 border-l-4 border-[#3EE984]/70 pl-3.5"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#3EE984]">
                Atualizações Recentes
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
                Novidades da StartBiz
              </h2>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                data-testid="btn-news-mockup-learn-more"
                onClick={() => setIsMockupNewsOpen(true)}
                className="px-4 py-2 rounded-full bg-[#3EE984] hover:bg-[#32d976] text-[#07130C] text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Saiba mais: Mockups</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => toggleSection('novidades')}
                aria-expanded={Boolean(expandedSections['novidades'])}
                className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-[#3EE984] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{expandedSections['novidades'] ? 'Minimizar' : 'Ver todas'}</span>
                {expandedSections['novidades'] ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {expandedSections['novidades'] && (
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-5 pt-2">
              <div className="bg-gradient-to-br from-[#101A28] to-[#0E1726] border border-[#3EE984]/35 rounded-2xl p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#3EE984]">
                      Destaque · Branding Studio
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      24 Suportes · 6 Categorias
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">
                    Novo Gerador de Mockups de Identidade Visual
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    A StartBiz aplica automaticamente o nome, o logótipo, a paleta e a tipografia da tua empresa em fotografias de estúdio com perspetiva, iluminação e texturas realistas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsMockupNewsOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-[#3EE984] hover:bg-[#32d976] text-[#07130C] text-xs font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Ver 6 novidades técnicas</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleSignInAction}
                    className="px-5 py-2.5 rounded-full border border-white/20 hover:border-[#3EE984] text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    Experimentar no Estúdio
                  </button>
                </div>
              </div>

              <div className="bg-[#101822] border border-white/[0.08] rounded-2xl p-5 space-y-3">
                {[
                  {
                    id: 'news-bizcoins',
                    tag: 'Economia & Recompensas',
                    color: 'text-amber-400',
                    title: 'BizCoins & Loja StartBiz',
                    desc: 'Ganha BizCoins ao cumprir tarefas no calendário e desbloquear conquistas da empresa para adquirir pacotes de dicas avançadas e identidades visuais de inspiração.',
                  },
                  {
                    id: 'news-calendar',
                    tag: 'Organização Inteligente',
                    color: 'text-cyan-400',
                    title: 'Gerador Automático por Horas Livres',
                    desc: 'Indica as tuas janelas de tempo disponíveis na semana e gera automaticamente um plano semanal equilibrado para o lançamento do negócio.',
                  },
                  {
                    id: 'news-backup',
                    tag: 'Portabilidade & Segurança',
                    color: 'text-emerald-400',
                    title: 'Cópia de Segurança Completa em PNG Único',
                    desc: 'Exporta identidade visual, agenda semanal, progresso, finanças e histórico num único documento PNG pronto para guardar ou imprimir.',
                  },
                ].map((news) => {
                  const isNewsOpen = Boolean(expandedCards[news.id]);
                  return (
                    <div
                      key={news.id}
                      className="pb-3 last:pb-0 border-b last:border-b-0 border-white/[0.07]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleCard(news.id)}
                        className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
                      >
                        <div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${news.color}`}>
                            {news.tag}
                          </span>
                          <h4 className="text-sm font-bold text-white">{news.title}</h4>
                        </div>
                        {isNewsOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>
                      {isNewsOpen && (
                        <p className="text-xs text-slate-400 leading-relaxed mt-2">
                          {news.desc}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Recursos & Aulas (Compacto por defeito) */}
      <section
        id="recursos"
        className="border-t border-white/[0.07] bg-[#090E14] py-8 sm:py-10 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#3EE984] tracking-wide">
                {strings.navIntroResources}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                Guias práticos e Aulas Business Kids
              </h2>
            </div>
            <button
              type="button"
              onClick={() => toggleSection('recursos')}
              aria-expanded={Boolean(expandedSections['recursos'])}
              className="self-start sm:self-auto px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-[#3EE984] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{expandedSections['recursos'] ? 'Minimizar' : 'Ver recursos'}</span>
              {expandedSections['recursos'] ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>

          {expandedSections['recursos'] && (
            <div className="space-y-5 pt-2">
              {onOpenAcademy && (
                <div className="bg-gradient-to-r from-[#0F2147] via-[#152D63] to-[#281F68] border border-purple-400/35 rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5 items-center">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        src="/assets/aistudio/mascot_fox.webp"
                        alt="Raposa Mascote Business Kids"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-12 h-12 rounded-xl bg-[#091530] border border-[#FACC15]/70 object-contain p-1 shrink-0"
                      />
                      <div>
                        <p className="text-xs font-extrabold text-[#FACC15]">
                          Programa Educativo · 4 Módulos · 15 Aulas
                        </p>
                        <h3 className="text-lg sm:text-xl font-extrabold text-white">
                          {strings.navAcademy}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      Aprende empreendedorismo passo a passo com explicações claras, apontamentos para o caderno, testes interativos, medalhas e certificado final.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenAcademy}
                      className="px-5 py-2.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <GraduationCap className="w-4 h-4 text-[#FACC15]" />
                      <span>Entrar nas Aulas Business Kids</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-white/15 bg-[#091530]">
                    <img
                      src="/assets/aistudio/academy_banner.webp"
                      alt="Percurso de aulas da Business Kids com a mascote raposa"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-40 object-cover"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={onOpenTutorial || onStartNewBusiness}
                  className="text-left bg-[#101822] hover:bg-[#141F2B] border border-white/[0.08] hover:border-[#3EE984]/45 rounded-2xl p-5 space-y-2 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-5 h-5 text-[#3EE984]" />
                  <h3 className="text-sm font-bold text-white">{strings.tutorialTitle}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    4 passos rápidos para configurar o calendário e desbloquear ferramentas.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={onOpenTips || onStartNewBusiness}
                  className="text-left bg-[#101822] hover:bg-[#141F2B] border border-white/[0.08] hover:border-[#3EE984]/45 rounded-2xl p-5 space-y-2 transition-colors cursor-pointer"
                >
                  <Lightbulb className="w-5 h-5 text-[#3EE984]" />
                  <h3 className="text-sm font-bold text-white">{strings.tipsTitle}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Biblioteca pesquisável com dicas práticas de marca, vendas e finanças.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={handleSignInAction}
                  className="text-left bg-[#101822] hover:bg-[#141F2B] border border-white/[0.08] hover:border-[#3EE984]/45 rounded-2xl p-5 space-y-2 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5 text-[#3EE984]" />
                  <h3 className="text-sm font-bold text-white">Workspace &amp; Backups</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Cópias em PNG e JSON, modo computador/telemóvel e múltiplas empresas.
                  </p>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-white/[0.07] bg-[#070B10] py-7 px-5 sm:px-8 lg:px-12 mt-auto">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <StartBizLogo size="sm" theme="dark" showTagline={false} />
            <span aria-hidden="true">·</span>
            <span>{strings.tagline}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Modal "Saiba mais" — Melhorias do Gerador de Mockups */}
      {isMockupNewsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          data-testid="mockup-news-modal"
          aria-label="Novidades do Gerador de Mockups StartBiz"
        >
          <div className="w-full max-w-2xl bg-[#0F1722] border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#3EE984]">
                  Novidades da StartBiz · Estúdio de Marca
                </p>
                <h3 className="text-xl font-extrabold text-white mt-0.5">
                  O que mudou no Gerador de Mockups
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMockupNewsOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Fechar janela de novidades"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    title: '1. Análise Automática Rigorosa',
                    desc: 'Deteta nome, logótipo próprio ou símbolo, paleta de cores exata, tipografia do estilo, setor e personalidade sem inventar cores novas.',
                  },
                  {
                    title: '2. 24 Suportes em 6 Categorias',
                    desc: 'Papelaria, Embalagens, Digital, Vestuário, Publicidade e Espaços Comerciais — 4 mockups profissionais por categoria.',
                  },
                  {
                    title: '3. Priorização por Setor',
                    desc: 'Marcas de moda destacam t-shirts, sacos e etiquetas; restaurantes priorizam fachadas e menus; tecnologia destaca web e app.',
                  },
                  {
                    title: '4. Integração Real em Perspetiva',
                    desc: 'Logótipos aplicados com sombras naturais, texturas de papel e algodão, reflexos de ecrã e alinhamento geométrico fiel.',
                  },
                  {
                    title: '5. Variações & Favoritos',
                    desc: 'Gera novas composições de estúdio com 1 clique, alterna iluminação clara ou escura e guarda os melhores suportes nos favoritos.',
                  },
                  {
                    title: '6. Exportação PNG Individual ou Dossier',
                    desc: 'Descarrega qualquer mockup isolado ou gera uma Apresentação Completa de Identidade Visual num único ficheiro PNG.',
                  },
                ].map((entry) => (
                  <div
                    key={entry.title}
                    className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4 space-y-1.5"
                  >
                    <h4 className="font-bold text-white text-sm">{entry.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{entry.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 bg-[#0A1018] border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsMockupNewsOpen(false)}
                className="px-4 py-2 rounded-full border border-white/20 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMockupNewsOpen(false);
                  handleSignInAction();
                }}
                className="px-5 py-2.5 rounded-full bg-[#3EE984] hover:bg-[#32d976] text-[#07130C] text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Abrir StartBiz e Experimentar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
