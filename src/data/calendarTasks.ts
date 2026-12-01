import {
  CalendarCategoryColor,
  CalendarTaskBlockDefinition,
  CalendarTaskId,
} from '../types';

export const WEEK_DAYS = [
  { index: 0, short: 'Seg', label: 'Segunda-feira' },
  { index: 1, short: 'Ter', label: 'Terça-feira' },
  { index: 2, short: 'Qua', label: 'Quarta-feira' },
  { index: 3, short: 'Qui', label: 'Quinta-feira' },
  { index: 4, short: 'Sex', label: 'Sexta-feira' },
  { index: 5, short: 'Sáb', label: 'Sábado' },
  { index: 6, short: 'Dom', label: 'Domingo' },
] as const;

export const DEFAULT_START_HOUR = 8;
export const DEFAULT_END_HOUR = 20;

export function getTimeSlotsForRange(
  startHour: number = DEFAULT_START_HOUR,
  endHour: number = DEFAULT_END_HOUR
): string[] {
  const safeStart = Math.max(5, Math.min(18, Math.floor(startHour)));
  const safeEnd = Math.max(safeStart + 1, Math.min(23, Math.floor(endHour)));
  const slots: string[] = [];
  for (let h = safeStart; h <= safeEnd; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
  }
  return slots;
}

export const TIME_SLOTS: string[] = getTimeSlotsForRange(
  DEFAULT_START_HOUR,
  DEFAULT_END_HOUR
);

export const CALENDAR_COLOR_STYLES: Record<
  CalendarCategoryColor,
  {
    label: string;
    bg: string;
    border: string;
    text: string;
    dot: string;
    hex: { bg: string; border: string; text: string };
  }
> = {
  indigo: {
    label: 'Índigo',
    bg: 'bg-indigo-50 dark:bg-indigo-500/15',
    border: 'border-indigo-200 dark:border-indigo-400/40 hover:border-indigo-400',
    text: 'text-indigo-900 dark:text-indigo-100',
    dot: 'bg-indigo-500',
    hex: { bg: '#EEF2FF', border: '#818CF8', text: '#312E81' },
  },
  violet: {
    label: 'Roxo',
    bg: 'bg-violet-50 dark:bg-violet-500/15',
    border: 'border-violet-200 dark:border-violet-400/40 hover:border-violet-400',
    text: 'text-violet-900 dark:text-violet-100',
    dot: 'bg-violet-500',
    hex: { bg: '#F5F3FF', border: '#A78BFA', text: '#4C1D95' },
  },
  cyan: {
    label: 'Ciano',
    bg: 'bg-sky-50 dark:bg-cyan-500/15',
    border: 'border-sky-200 dark:border-cyan-400/40 hover:border-sky-400',
    text: 'text-sky-900 dark:text-cyan-100',
    dot: 'bg-cyan-500',
    hex: { bg: '#F0F9FF', border: '#38BDF8', text: '#0C4A6E' },
  },
  emerald: {
    label: 'Esmeralda',
    bg: 'bg-emerald-50 dark:bg-emerald-500/15',
    border: 'border-emerald-200 dark:border-emerald-400/40 hover:border-emerald-400',
    text: 'text-emerald-900 dark:text-emerald-100',
    dot: 'bg-emerald-500',
    hex: { bg: '#ECFDF5', border: '#34D399', text: '#064E3B' },
  },
  amber: {
    label: 'Âmbar',
    bg: 'bg-amber-50 dark:bg-amber-500/15',
    border: 'border-amber-200 dark:border-amber-400/40 hover:border-amber-400',
    text: 'text-amber-900 dark:text-amber-100',
    dot: 'bg-amber-500',
    hex: { bg: '#FFFBEB', border: '#FBBF24', text: '#78350F' },
  },
  rose: {
    label: 'Rosa',
    bg: 'bg-rose-50 dark:bg-rose-500/15',
    border: 'border-rose-200 dark:border-rose-400/40 hover:border-rose-400',
    text: 'text-rose-900 dark:text-rose-100',
    dot: 'bg-rose-500',
    hex: { bg: '#FFF1F2', border: '#FB7185', text: '#881337' },
  },
  slate: {
    label: 'Neutro',
    bg: 'bg-slate-100 dark:bg-slate-500/20',
    border: 'border-slate-300 dark:border-slate-400/40 hover:border-slate-400',
    text: 'text-slate-900 dark:text-slate-100',
    dot: 'bg-slate-500',
    hex: { bg: '#F1F5F9', border: '#94A3B8', text: '#1E293B' },
  },
};

export const CALENDAR_TASK_BLOCKS: CalendarTaskBlockDefinition[] = [
  {
    id: 'company_identity',
    title: 'Identidade da Empresa',
    shortDesc: 'Nome, setor, produto/serviço e ideia base.',
    targetView: 'idea',
    isEssential: true,
    iconName: 'Building2',
    accentBg: 'bg-indigo-50 dark:bg-indigo-500/15',
    accentBorder: 'border-indigo-200 dark:border-indigo-400/40 hover:border-indigo-400',
    accentText: 'text-indigo-900 dark:text-indigo-100',
    badgeDot: 'bg-indigo-600',
    defaultColor: 'indigo',
  },
  {
    id: 'brand_identity',
    title: 'Identidade da Marca',
    shortDesc: 'Logótipo, cores, slogan, website e mockups.',
    targetView: 'brand',
    isEssential: true,
    iconName: 'Palette',
    accentBg: 'bg-violet-50 dark:bg-violet-500/15',
    accentBorder: 'border-violet-200 dark:border-violet-400/40 hover:border-violet-400',
    accentText: 'text-violet-900 dark:text-violet-100',
    badgeDot: 'bg-violet-600',
    defaultColor: 'violet',
  },
  {
    id: 'manage_money',
    title: 'Gerir Dinheiro',
    shortDesc: 'Preços, custos fixos, vendas e fluxo real.',
    targetView: 'finances',
    isEssential: true,
    iconName: 'DollarSign',
    accentBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    accentBorder: 'border-emerald-200 dark:border-emerald-400/40 hover:border-emerald-400',
    accentText: 'text-emerald-900 dark:text-emerald-100',
    badgeDot: 'bg-emerald-600',
    defaultColor: 'emerald',
  },
  {
    id: 'manage_stock',
    title: 'Gerir Stock',
    shortDesc: 'Produtos, quantidades, alertas e inventário.',
    targetView: 'produtos',
    isEssential: true,
    iconName: 'Package',
    accentBg: 'bg-amber-50 dark:bg-amber-500/15',
    accentBorder: 'border-amber-200 dark:border-amber-400/40 hover:border-amber-400',
    accentText: 'text-amber-900 dark:text-amber-100',
    badgeDot: 'bg-amber-600',
    defaultColor: 'amber',
  },
  {
    id: 'clients',
    title: 'Clientes',
    shortDesc: 'Público-alvo, problemas e base de clientes.',
    targetView: 'client',
    isEssential: true,
    iconName: 'Users',
    accentBg: 'bg-sky-50 dark:bg-cyan-500/15',
    accentBorder: 'border-sky-200 dark:border-cyan-400/40 hover:border-sky-400',
    accentText: 'text-sky-900 dark:text-cyan-100',
    badgeDot: 'bg-sky-600',
    defaultColor: 'cyan',
  },
  {
    id: 'marketing',
    title: 'Marketing',
    shortDesc: 'Redes sociais, anúncios e campanhas.',
    targetView: 'marketing',
    isEssential: true,
    iconName: 'Megaphone',
    accentBg: 'bg-rose-50 dark:bg-rose-500/15',
    accentBorder: 'border-rose-200 dark:border-rose-400/40 hover:border-rose-400',
    accentText: 'text-rose-900 dark:text-rose-100',
    badgeDot: 'bg-rose-600',
    defaultColor: 'rose',
  },
  {
    id: 'team',
    title: 'Gerir Equipa',
    shortDesc: 'Cargos, colaboradores e custos salariais.',
    targetView: 'equipa',
    isEssential: false,
    iconName: 'UserCheck',
    accentBg: 'bg-teal-50 dark:bg-emerald-500/15',
    accentBorder: 'border-teal-200 dark:border-emerald-400/40 hover:border-teal-400',
    accentText: 'text-teal-900 dark:text-emerald-100',
    badgeDot: 'bg-teal-600',
    defaultColor: 'emerald',
  },
  {
    id: 'audit_test',
    title: 'Testar Negócio',
    shortDesc: 'Auditoria de riscos e prontidão comercial.',
    targetView: 'test',
    isEssential: false,
    iconName: 'ShieldCheck',
    accentBg: 'bg-slate-100 dark:bg-slate-500/20',
    accentBorder: 'border-slate-300 dark:border-slate-400/40 hover:border-slate-400',
    accentText: 'text-slate-900 dark:text-slate-100',
    badgeDot: 'bg-slate-600',
    defaultColor: 'slate',
  },
  {
    id: 'business_plan',
    title: 'Plano de Negócio',
    shortDesc: 'Documento executivo e plano de 30 dias.',
    targetView: 'plan',
    isEssential: false,
    iconName: 'FileText',
    accentBg: 'bg-blue-50 dark:bg-indigo-500/15',
    accentBorder: 'border-blue-200 dark:border-indigo-400/40 hover:border-blue-400',
    accentText: 'text-blue-900 dark:text-indigo-100',
    badgeDot: 'bg-blue-600',
    defaultColor: 'indigo',
  },
  {
    id: 'presentation',
    title: 'Apresentação (.pptx)',
    shortDesc: 'Pitch deck editável para clientes e parceiros.',
    targetView: 'presentation',
    isEssential: false,
    iconName: 'Presentation',
    accentBg: 'bg-purple-50 dark:bg-violet-500/15',
    accentBorder: 'border-purple-200 dark:border-violet-400/40 hover:border-purple-400',
    accentText: 'text-purple-900 dark:text-violet-100',
    badgeDot: 'bg-purple-600',
    defaultColor: 'violet',
  },
];

export const ESSENTIAL_TASK_IDS: CalendarTaskId[] = CALENDAR_TASK_BLOCKS.filter(
  (b) => b.isEssential
).map((b) => b.id);

export function getTaskBlockDefinition(
  taskId: CalendarTaskId | 'custom'
): CalendarTaskBlockDefinition | undefined {
  if (taskId === 'custom') return undefined;
  return CALENDAR_TASK_BLOCKS.find((b) => b.id === taskId);
}

/** JS getDay() returns 0=Sunday..6=Saturday. Convert to Monday=0..Sunday=6 */
export function getTodayDayIndex(): number {
  const jsDay = new Date().getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

/** Returns short formatted date labels (Mon..Sun) for the current week */
export function getWeekDayDateLabels(language: string = 'pt'): string[] {
  const localeMap: Record<string, string> = {
    pt: 'pt-PT',
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
  };
  const locale = localeMap[language] || 'pt-PT';
  const now = new Date();
  const mondayOffset = now.getDay() === 0 ? -6 : 1 - now.getDay();
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toLocaleDateString(locale, { day: 'numeric', month: 'short' }).replace('.', '');
  });
}

/** Returns the current hour formatted as HH:00 if within displayed slots, else 10:00 fallback when present */
export function getHighlightedHourSlot(slots: string[]): string | null {
  const currentHourSlot = `${String(new Date().getHours()).padStart(2, '0')}:00`;
  if (slots.includes(currentHourSlot)) return currentHourSlot;
  if (slots.includes('10:00')) return '10:00';
  return null;
}
