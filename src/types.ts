export type BusinessArea =
  | 'Tecnologia'
  | 'Restaurante'
  | 'Loja'
  | 'Serviços'
  | 'Educação'
  | 'Desporto'
  | 'Beleza'
  | 'Saúde'
  | 'Artesanato'
  | 'Outro';

export type BrandStyle =
  | 'Moderno'
  | 'Minimalista'
  | 'Elegante'
  | 'Jovem'
  | 'Profissional'
  | 'Divertido';

export type ColorPresetId =
  | 'natureza'
  | 'moderna'
  | 'elegante'
  | 'quente'
  | 'pastel'
  | 'vibrante'
  | 'preto-branco'
  | 'azul-branco'
  | 'verde-branco'
  | 'roxo-branco'
  | 'laranja-preto'
  | 'vermelho-branco'
  | 'dourado-preto'
  | 'turquesa-marinho';

export interface ColorPreset {
  id: ColorPresetId;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  bgLight: string;
  textLight: string;
  description: string;
  paletteColors: [string, string, string, string];
  colorLabels?: [string, string, string, string];
}

export interface BrandIdentity {
  colors: ColorPresetId;
  style: BrandStyle;
  businessType: BusinessArea;
  slogan: string;
  logoIcon: string;
  customPalette?: [string, string, string, string];
  uploadedLogoUrl?: string;
  favoriteMockupIds?: string[];
}

export type MockupCategoryId =
  | 'papelaria'
  | 'embalagens'
  | 'digital'
  | 'vestuario'
  | 'publicidade'
  | 'espacos';

export type SectorFocus =
  | 'fashion'
  | 'food'
  | 'tech'
  | 'cosmetics'
  | 'agency'
  | 'sports'
  | 'craft'
  | 'general';

export interface BrandAnalysisProfile {
  brandName: string;
  slogan: string;
  iconName: string;
  uploadedLogoUrl?: string;
  colorsId: ColorPresetId;
  palette: [string, string, string, string];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  softBgColor: string;
  onPrimaryText: string;
  onAccentText: string;
  style: BrandStyle;
  typography: {
    headingFontCss: string;
    bodyFontCss: string;
    canvasHeadingFamily: string;
    canvasBodyFamily: string;
    nameLetterSpacing: string;
    uppercaseName: boolean;
    headingWeight: string;
    isSerif: boolean;
    label: string;
  };
  sector: BusinessArea;
  sectorFocus: SectorFocus;
  sectorFocusLabel: string;
  personalityTraits: string[];
  voiceTone: string;
  contact: {
    domain: string;
    email: string;
    phone: string;
    location: string;
    handle: string;
  };
  featuredOffering: {
    title: string;
    priceFormatted: string;
    category: string;
  };
}

export interface MockupVariantConfig {
  index: number;
  label: string;
  surfaceTone: 'neutral' | 'brand' | 'dark';
  angleLabel: string;
}

export interface MockupTemplateDefinition {
  id: string;
  category: MockupCategoryId;
  title: string;
  subtitle: string;
  materialSpec: string;
  dimensionsSpec: string;
  sectorPriorities: Partial<Record<SectorFocus, number>>;
  sectorReasonMap?: Partial<Record<SectorFocus, string>>;
  defaultReason: string;
  usesStudioPhoto?: boolean;
}

export interface MonthlyForecast {
  month: string;
  clients: number;
}

// 2. Clientes
export type ClientCategory = 'VIP' | 'Recorrente' | 'Lead' | 'Novo' | 'Inativo' | 'B2B';
export interface ClientItem {
  id: string;
  name: string;
  email: string;
  phone?: string;
  category: ClientCategory;
  totalSpent: number;
  notes?: string;
  createdAt: string;
}

// 3. Produtos/Serviços
export type ProductType = 'Produto' | 'Serviço';
export interface ProductItem {
  id: string;
  name: string;
  type: ProductType;
  category: string;
  price: number;
  unitCost: number;
  stock: number;
  minStockAlert?: number;
  description: string;
}

// 4. Finanças & Vendas
export type TransactionType = 'receita' | 'despesa';
export interface FinancialTransaction {
  id: string;
  type: TransactionType;
  description: string;
  amount: number;
  category: string;
  date: string;
  linkedProductId?: string;
  linkedClientId?: string;
}
export interface FinancialBudget {
  monthlyBudget: number;
  marketingBudget: number;
}

export interface SaleRecord {
  id: string;
  productId: string;
  productName: string;
  clientId?: string;
  clientName?: string;
  quantity: number;
  unitPrice: number;
  unitCost: number;
  totalAmount: number;
  profitAmount: number;
  date: string;
  notes?: string;
}

// 5. Marketing
export interface MarketingCampaign {
  id: string;
  name: string;
  channel: string;
  budget: number;
  startDate: string;
  endDate: string;
  objective: string;
  reach: number;
  clicks: number;
  conversions: number;
  revenueGenerated: number;
}
export interface SocialMediaAccount {
  id: string;
  platform: 'Instagram' | 'TikTok' | 'LinkedIn' | 'Facebook' | 'YouTube' | 'Twitter/X' | 'WhatsApp' | 'Outro';
  handle: string;
  url: string;
  followers?: number;
}

// 6. Equipa
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  monthlySalary: number;
  contractType: 'Full-time' | 'Part-time' | 'Estágio' | 'Freelance' | 'Fundador';
  startDate: string;
}

// 7. Objetivos
export type GoalHorizon = 'diario' | 'semanal' | 'mensal';

export interface BusinessGoal {
  id: string;
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
  category: 'Vendas' | 'Marketing' | 'Produto' | 'Equipa' | 'Geral';
  horizon?: GoalHorizon;
  isCompleted: boolean;
}

// 8. Plano / Tarefas
export type TaskPriority = 'Baixa' | 'Média' | 'Alta' | 'Urgente';
export type TaskStatus = 'Pendente' | 'Em Progresso' | 'Em Revisão' | 'Concluída';
export interface PlanTask {
  id: string;
  title: string;
  description: string;
  stage: string;
  priority: TaskPriority;
  status: TaskStatus;
  deadline: string;
  assignee?: string;
  completedAt?: string;
}

export interface FinancialData {
  averagePrice: number;
  expectedClients: number;
  unitCost: number;
  fixedCosts: number;
  initialInvestment: number;
  monthlySalesTarget: number;
  forecasts: MonthlyForecast[];
}

// Histórico & Atividades
export type ActivityCategory =
  | 'empresa'
  | 'calendario'
  | 'marca'
  | 'produtos'
  | 'vendas'
  | 'financas'
  | 'clientes'
  | 'marketing'
  | 'equipa'
  | 'objetivos'
  | 'academia'
  | 'sistema';

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  category: ActivityCategory;
  title: string;
  detail?: string;
}

// Conquistas
export type AchievementId =
  | 'first_identity'
  | 'brand_created'
  | 'first_product'
  | 'first_client'
  | 'marketing_plan'
  | 'first_sale'
  | 'calendar_week_done'
  | 'company_75'
  | 'backup_safe'
  | 'calendar_built'
  | 'first_calendar_task'
  | 'team_started'
  | 'goal_crusher'
  | 'five_sales_pro'
  | 'website_published'
  | 'company_100';

export interface AchievementDefinition {
  id: AchievementId;
  title: string;
  description: string;
  iconName: string;
  category: string;
  coinReward: number;
}

export type StoreItemCategory = 'tips_pack' | 'brand_identity' | 'business_kit';

export interface BizStoreTip {
  title: string;
  detail: string;
}

export interface BizStoreBrandPreset {
  brandNameSuggestion: string;
  slogan: string;
  colors: ColorPresetId;
  style: BrandStyle;
  logoIcon: string;
  businessArea: BusinessArea;
  voiceTone: string;
}

export interface BizStoreItem {
  id: string;
  category: StoreItemCategory;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  iconName: string;
  accentColor: string;
  badge: string;
  tipsContent?: BizStoreTip[];
  brandPreset?: BizStoreBrandPreset;
  kitHighlights?: string[];
}

export type CalendarCategoryColor =
  | 'indigo'
  | 'violet'
  | 'cyan'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'slate';

export type CalendarRepeatRule = 'none' | 'daily' | 'weekdays' | 'weekly';

export interface CalendarSettings {
  startHour: number; // e.g. 8
  endHour: number;   // e.g. 20
}

export interface CompanyProfile {
  id: string;
  name: string;
  description?: string;
  businessArea: BusinessArea;
  productService: string;
  targetAudience: string;
  targetAudienceDetails?: {
    ageRange?: string;
    channels?: string[];
    demographics?: string;
  };
  problemSolved: string;
  location: string;
  contactPhone?: string;
  contactEmail?: string;
  createdAt: string;
  updatedAt: string;
  financials: FinancialData;
  brand: BrandIdentity;
  marketingChannels: string[];
  primaryObjective: string;
  companyObjectives?: string[];
  nextSteps: string[];
  checklist: {
    idea: boolean;
    targetAudience: boolean;
    product: boolean;
    identity: boolean;
    finances: boolean;
    marketing: boolean;
    objectives: boolean;
  };

  clients?: ClientItem[];
  products?: ProductItem[];
  transactions?: FinancialTransaction[];
  budget?: FinancialBudget;
  campaigns?: MarketingCampaign[];
  socialAccounts?: SocialMediaAccount[];
  team?: TeamMember[];
  goals?: BusinessGoal[];
  tasks?: PlanTask[];
  sales?: SaleRecord[];

  // Notas associadas à empresa
  notes?: CompanyNote[];

  // Pilar de Tarefas & Agenda do Empreendedor
  reminderTasks?: ReminderTask[];
  selectedScheduleProfile?: ScheduleProfileType;
  selectedScheduleOption?: ScheduleOptionId;
  dailyReflections?: DailyReflectionEntry[];
  dailyRuleChecklist?: DailyFourPillarsRule;

  // Calendário Semanal de Tarefas Avançado
  weeklyCalendar?: ScheduledCalendarBlock[];
  calendarSettings?: CalendarSettings;
  isCalendarCompleted?: boolean;

  // Histórico, Conquistas e Recompensas BizCoins por Empresa
  activityHistory?: ActivityLogEntry[];
  unlockedAchievements?: Partial<Record<AchievementId, string>>; // ISO date when unlocked
  rewardedAchievements?: Partial<Record<AchievementId, boolean>>;
  rewardedCalendarBlockIds?: string[];
  calendarSetupRewarded?: boolean;

  // Sistema de Aulas Business Kids
  businessKidsAcademy?: BusinessKidsProgress;
}

export interface WorkspaceState {
  version: number;
  activeCompanyId: string;
  companies: CompanyProfile[];
  lastBackupAt?: string;
  bizCoins?: number;
  purchasedStoreItemIds?: string[];
}

export type CalendarTaskId =
  | 'company_identity'
  | 'brand_identity'
  | 'manage_money'
  | 'manage_stock'
  | 'clients'
  | 'marketing'
  | 'team'
  | 'audit_test'
  | 'business_plan'
  | 'presentation';

export type CalendarTargetView =
  | 'idea'
  | 'brand'
  | 'finances'
  | 'produtos'
  | 'client'
  | 'marketing'
  | 'equipa'
  | 'test'
  | 'plan'
  | 'presentation';

export type AppView =
  | 'intro'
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

export interface CalendarTaskBlockDefinition {
  id: CalendarTaskId;
  title: string;
  shortDesc: string;
  targetView: CalendarTargetView;
  isEssential: boolean;
  iconName: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  badgeDot: string;
  defaultColor: CalendarCategoryColor;
}

export interface ScheduledCalendarBlock {
  instanceId: string;
  taskTypeId: CalendarTaskId | 'custom';
  dayIndex: number; // 0 = Segunda ... 6 = Domingo
  timeSlot: string; // e.g. '09:00'
  customTitle?: string;
  categoryColor?: CalendarCategoryColor;
  durationMinutes?: number;
  notes?: string;
  completed?: boolean;
  completedAt?: string;
  repeatRule?: CalendarRepeatRule;
}

export type AppLanguage = 'pt' | 'en' | 'es' | 'fr' | 'de';
export type ThemeMode = 'light' | 'dark';
export type DeviceMode = 'desktop' | 'mobile';
export type ExperienceMode = 'standard' | 'kids';

export interface AppSettings {
  language: AppLanguage;
  theme: ThemeMode;
  deviceMode: DeviceMode;
  experienceMode: ExperienceMode;
}

// Pilar de Tarefas & Agenda do Empreendedor
export type ReminderCategory = 'inicial' | 'diaria' | 'personalizada';
export type ReminderPriority = 'Baixa' | 'Média' | 'Alta' | 'Urgente';

export interface ReminderTask {
  id: string;
  title: string;
  description?: string;
  category: ReminderCategory;
  subCategory?: string;
  priority: ReminderPriority;
  time?: string;
  date?: string;
  isCompleted: boolean;
  completedAt?: string;
  createdAt: string;
  originPredefinedId?: string;
}

export type ScheduleProfileType = 'estudante' | 'trabalhador';
export type ScheduleOptionId = 'opcao_1' | 'opcao_2' | 'opcao_3';

export interface DailyReflectionEntry {
  id: string;
  date: string;
  whatDone: string;
  salesAmount: string;
  whatWentWrong: string;
  whatLearned: string;
  tomorrowPriority: string;
  createdAt: string;
}

export interface DailyFourPillarsRule {
  date: string;
  makeMoney: boolean;
  makeMoneyNote?: string;
  getClients: boolean;
  getClientsNote?: string;
  improveBusiness: boolean;
  improveBusinessNote?: string;
  learnSomething: boolean;
  learnSomethingNote?: string;
}

export type TipCategory =
  | 'ideia'
  | 'marca'
  | 'financas'
  | 'clientes'
  | 'marketing'
  | 'vendas'
  | 'organizacao';

export interface EducationalTip {
  id: number;
  category: TipCategory;
  categoryTitle: string;
  tipNumber: number;
  title: string;
  description: string;
  actionableStep: string;
}

export type NoteCategory =
  | 'Geral'
  | 'Ideias'
  | 'Website'
  | 'Marketing'
  | 'Reunião'
  | 'Finanças'
  | 'Prompts IA';

export type NoteColor = 'slate' | 'emerald' | 'blue' | 'amber' | 'purple';

export interface CompanyNote {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  colorTag: NoteColor;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WebsiteProductItem {
  id: string;
  title: string;
  price: string;
  badge: string;
  desc: string;
  image: string;
}

export interface WebsiteFeatureItem {
  title: string;
  desc: string;
  icon: string;
}

export interface WebsiteTestimonialItem {
  name: string;
  role: string;
  text: string;
  stars: number;
}

export type WebsiteBlockType =
  | 'navbar'
  | 'hero'
  | 'title'
  | 'subtitle'
  | 'text'
  | 'carousel'
  | 'features'
  | 'testimonials'
  | 'pricing'
  | 'contact'
  | 'footer';

export interface WebsiteBlockContent {
  text?: string;
  tag?: string;
  size?: string;
  heading?: string;
  subheading?: string;
  brandText?: string;
  links?: string[];
  ctaText?: string;
  badgeText?: string;
  headline?: string;
  description?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
  sectionTitle?: string;
  title?: string;
  subtitle?: string;
  phone?: string;
  email?: string;
  btnText?: string;
  tagline?: string;
  year?: string;
  location?: string;
  items?: WebsiteProductItem[] | WebsiteFeatureItem[] | WebsiteTestimonialItem[];
}

export interface WebsiteBlockStyles {
  bg: string;
  textColor: string;
  align: 'left' | 'center' | 'right';
  paddingY: 'sm' | 'md' | 'lg';
}

export interface WebsiteBlock {
  id: string;
  type: WebsiteBlockType;
  content: WebsiteBlockContent;
  styles: WebsiteBlockStyles;
}

// ======================================================
// SISTEMA DE AULAS BUSINESS KIDS
// ======================================================
export type LessonTabId = 'learn' | 'notes' | 'apply';
export type LessonModuleId = 1 | 2 | 3 | 4;
export type QuizOptionKey = 'A' | 'B' | 'C' | 'D';
export type QuizQuestionKind = 'definition' | 'comprehension' | 'application';

export interface LessonGlossaryTerm {
  term: string;
  meaning: string;
}

export interface LessonExplanationSection {
  id: string;
  heading: string;
  body: string[];
  glossaryTerms?: LessonGlossaryTerm[];
  realWorldExample: {
    title: string;
    story: string;
  };
  memorizeHighlight: string;
}

export interface LessonNotebookTable {
  title: string;
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LessonNotebookSchemaNode {
  label: string;
  sublabel?: string;
  highlight?: boolean;
}

export interface LessonNotebookSchema {
  title: string;
  subtitle?: string;
  kind: 'flow' | 'branches';
  nodes: LessonNotebookSchemaNode[];
}

export interface LessonNotebookContent {
  summaryPoints: string[];
  definitions: { term: string; definition: string }[];
  keyTakeaways: string[];
  openQuestions: string[];
  tables: LessonNotebookTable[];
  schemas: LessonNotebookSchema[];
}

export interface LessonSimulationExample {
  companyName: string;
  sector: string;
  story: string;
  metrics: { label: string; value: string }[];
  lessonLearned: string;
}

export interface LessonPracticeExercise {
  id: string;
  title: string;
  scenario: string;
  question: string;
  choices: {
    key: QuizOptionKey;
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface LessonQuizOption {
  key: QuizOptionKey;
  text: string;
}

export interface LessonQuizQuestion {
  id: string;
  kind: QuizQuestionKind;
  question: string;
  options: LessonQuizOption[];
  correctKey: QuizOptionKey;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface BusinessKidsLesson {
  id: number;
  moduleId: LessonModuleId;
  moduleTitle: string;
  title: string;
  objective: string;
  intro: string;
  kidsFunExample?: string;
  iconName: string;
  illustrationCaption: string;
  learningGoals: string[];
  mascotTip: string;
  mascotSuccessMsg: string;
  explanationIntro: string;
  explanationSections: LessonExplanationSection[];
  finalSummary: string;
  notebook: LessonNotebookContent;
  examples: LessonSimulationExample[];
  exercises: LessonPracticeExercise[];
  quiz: LessonQuizQuestion[];
}

export interface BusinessKidsModuleMeta {
  id: LessonModuleId;
  title: string;
  subtitle: string;
  medalId: string;
  medalTitle: string;
  medalDescription: string;
  lessonIds: number[];
}

export interface LessonProgressRecord {
  lessonId: number;
  visitedTabs: LessonTabId[];
  completedGoals: string[];
  exerciseAnswers: Record<string, QuizOptionKey>;
  quizAnswers: Record<string, QuizOptionKey>;
  quizSubmitted: boolean;
  lastScorePercent?: number;
  bestScorePercent?: number;
  passed: boolean;
  completedAt?: string;
  attempts: number;
}

export interface BusinessKidsProgress {
  currentLessonId: number;
  currentTab: LessonTabId;
  points: number;
  lessons: Record<number, LessonProgressRecord>;
  unlockedMedals: string[];
  certificateEarnedAt?: string;
  studentName?: string;
}

export interface AuthUser {
  username: string;
  createdAt: string;
}

export interface AccountSnapshot {
  workspace: WorkspaceState;
  settings: AppSettings;
  lastView: string;
  isEditingCalendar: boolean;
  savedAt?: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}


