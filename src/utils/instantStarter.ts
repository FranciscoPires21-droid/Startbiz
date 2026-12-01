import {
  BrandStyle,
  BusinessArea,
  ColorPresetId,
  CompanyProfile,
  ProductItem,
} from '../types';
import { COLOR_PRESETS } from '../data/brandTemplates';
import { generateCalendarFromFreeHours } from './calendarGenerator';
import { computeFinancialMetrics } from './financialHealth';
import { createFreshProfile } from './storage';

export interface InstantNichePreset {
  id: string;
  label: string;
  businessArea: BusinessArea;
  colorPresetId: ColorPresetId;
  style: BrandStyle;
  iconName: string;
  sampleNames: string[];
  sampleSlogans: string[];
  productName: string;
  productService: string;
  targetAudience: string;
  problemSolved: string;
  averagePrice: number;
  expectedClients: number;
  unitCost: number;
  fixedCosts: number;
  initialInvestment: number;
  sampleSocialHeadlines: string[];
}

export interface InstantCompanyPreview {
  nicheId: string;
  nicheLabel: string;
  variationIndex: number;
  companyName: string;
  slogan: string;
  businessArea: BusinessArea;
  style: BrandStyle;
  colorPresetId: ColorPresetId;
  palette: [string, string, string, string];
  iconName: string;
  productName: string;
  productService: string;
  targetAudience: string;
  problemSolved: string;
  location: string;
  averagePrice: number;
  expectedClients: number;
  unitCost: number;
  fixedCosts: number;
  initialInvestment: number;
  monthlyRevenue: number;
  monthlyProfit: number;
  breakEvenClients: number;
  profitMarginPercent: number;
  sampleSocialHeadline: string;
  miniPlanPoints: [string, string, string];
}

export const INSTANT_NICHES: InstantNichePreset[] = [
  {
    id: 'eco-shop',
    label: 'Loja Eco',
    businessArea: 'Loja',
    colorPresetId: 'natureza',
    style: 'Moderno',
    iconName: 'Leaf',
    sampleNames: ['VerdeVivo Market', 'Raiz Pura Shop', 'EcoNinho Studio'],
    sampleSlogans: [
      'Escolhas conscientes para o teu dia a dia.',
      'Produtos sustentáveis sem complicações.',
      'Qualidade natural pensada para durar.',
    ],
    productName: 'Kit Casa Sustentável',
    productService: 'Produtos ecológicos reutilizáveis e embalagens zero desperdício',
    targetAudience: 'Famílias e jovens adultos que procuram consumo sustentável',
    problemSolved: 'Reduzir plástico descartável em casa sem gastar mais nem perder praticidade',
    averagePrice: 28,
    expectedClients: 75,
    unitCost: 11,
    fixedCosts: 480,
    initialInvestment: 1800,
    sampleSocialHeadlines: [
      'Troca 3 itens da tua cozinha hoje e poupa 40% em plástico este mês.',
      'Novo Kit Zero Desperdício: simples, bonito e feito para durar anos.',
    ],
  },
  {
    id: 'cafe-bakery',
    label: 'Cafetaria',
    businessArea: 'Restaurante',
    colorPresetId: 'quente',
    style: 'Elegante',
    iconName: 'Coffee',
    sampleNames: ['Grão & Brasa', 'Atelier do Café', 'Pão Quente Café'],
    sampleSlogans: [
      'Café de especialidade e pão artesanal todos os dias.',
      'O teu ponto de pausa com sabor verdadeiro.',
      'Feito cedo, servido com calma.',
    ],
    productName: 'Menu Pequeno-Almoço Artesanal',
    productService: 'Café de especialidade, pastelaria artesanal e entregas locais',
    targetAudience: 'Trabalhadores locais, estudantes e amantes de café de bairro',
    problemSolved: 'Oferecer um pequeno-almoço rápido, fresco e memorável antes do trabalho',
    averagePrice: 12,
    expectedClients: 220,
    unitCost: 4,
    fixedCosts: 950,
    initialInvestment: 4500,
    sampleSocialHeadlines: [
      'Fornada das 08:30 a sair agora — garante o teu combo café + croissant.',
      'Trabalhas por perto? Encomenda o café da equipa em 1 clique.',
    ],
  },
  {
    id: 'tech-saas',
    label: 'Tech SaaS',
    businessArea: 'Tecnologia',
    colorPresetId: 'moderna',
    style: 'Minimalista',
    iconName: 'Rocket',
    sampleNames: ['PulsoFlow', 'ClarityDesk', 'NexaAgenda'],
    sampleSlogans: [
      'Automatiza o trabalho repetitivo em minutos.',
      'Software claro para equipas que querem foco.',
      'Menos folhas de cálculo, mais decisões certas.',
    ],
    productName: 'Subscrição Mensal Pro',
    productService: 'Plataforma web de agendamento e faturação automática para PMEs',
    targetAudience: 'Pequenas empresas de serviços e profissionais independentes',
    problemSolved: 'Eliminar horas perdidas a confirmar marcações e organizar faturas manualmente',
    averagePrice: 39,
    expectedClients: 55,
    unitCost: 5,
    fixedCosts: 620,
    initialInvestment: 2400,
    sampleSocialHeadlines: [
      'Poupa 6 horas por semana na gestão de marcações — testa em 30 segundos.',
      'A tua agenda e recibos num único painel sem curvas de aprendizagem.',
    ],
  },
  {
    id: 'services-b2b',
    label: 'Serviços',
    businessArea: 'Serviços',
    colorPresetId: 'elegante',
    style: 'Profissional',
    iconName: 'Briefcase',
    sampleNames: ['Ponto Certo Consultoria', 'Impulso Local', 'Vetor Digital'],
    sampleSlogans: [
      'Estratégia prática para crescer com previsibilidade.',
      'Parceiro direto dos teus resultados mensais.',
      'Menos ruído, mais clientes fechados.',
    ],
    productName: 'Pacote Presença & Vendas',
    productService: 'Gestão de presença digital e funil comercial para negócios locais',
    targetAudience: 'Comércio local, clínicas e gabinetes de arquitetura',
    problemSolved: 'Atrair pedidos de orçamento consistentes sem depender só do passa-palavra',
    averagePrice: 190,
    expectedClients: 14,
    unitCost: 35,
    fixedCosts: 650,
    initialInvestment: 1200,
    sampleSocialHeadlines: [
      '3 ajustes no teu perfil local que duplicam pedidos de orçamento esta semana.',
      'Diagnóstico gratuito em 15 minutos para clínicas e lojas da cidade.',
    ],
  },
  {
    id: 'wellness-health',
    label: 'Bem-Estar',
    businessArea: 'Saúde',
    colorPresetId: 'pastel',
    style: 'Minimalista',
    iconName: 'Heart',
    sampleNames: ['CalmaStudio', 'Equilíbrio Vivo', 'Respira Bem'],
    sampleSlogans: [
      'Movimento e descanso pensados para a tua rotina.',
      'Cuida do corpo e da mente sem pressa.',
      'Pequenos hábitos diários, grande energia.',
    ],
    productName: 'Plano Mensal 4 Sessões',
    productService: 'Aulas de mobilidade, pilates e acompanhamento de bem-estar',
    targetAudience: 'Profissionais em teletrabalho que procuram postura e energia',
    problemSolved: 'Aliviar dores de costas e stress semanal com sessões curtas perto de casa',
    averagePrice: 55,
    expectedClients: 42,
    unitCost: 12,
    fixedCosts: 780,
    initialInvestment: 2600,
    sampleSocialHeadlines: [
      '15 minutos entre reuniões para soltar ombros e costas — experimenta esta semana.',
      'Turmas pequenas (máx. 6 pessoas) com acompanhamento próximo.',
    ],
  },
  {
    id: 'creative-kids',
    label: 'Criativo & Kids',
    businessArea: 'Artesanato',
    colorPresetId: 'vibrante',
    style: 'Divertido',
    iconName: 'Sparkles',
    sampleNames: ['Fábrica de Ideias', 'Cor & Papel', 'Oficina Brilhar'],
    sampleSlogans: [
      'Kits criativos para inventar, montar e oferecer.',
      'Aprender e criar com as próprias mãos.',
      'Cada caixa traz uma nova aventura.',
    ],
    productName: 'Caixa Criativa DIY',
    productService: 'Kits de trabalhos manuais e jogos educativos feitos à mão',
    targetAudience: 'Pais, escolas e jovens criadores dos 7 aos 14 anos',
    problemSolved: 'Substituir horas de ecrã por atividades criativas prontas a usar em casa',
    averagePrice: 22,
    expectedClients: 85,
    unitCost: 7,
    fixedCosts: 360,
    initialInvestment: 900,
    sampleSocialHeadlines: [
      'Abre a caixa, segue 3 passos e constrói o teu primeiro projeto em família.',
      'Edição da semana: Kit Oficina Solar pronto em 20 minutos.',
    ],
  },
];

function inferNicheFromIdeaText(rawText: string): InstantNichePreset {
  const normalized = rawText.toLowerCase();
  if (/café|cafe|padaria|bolo|restaurante|comida|doce|gelado|pão/.test(normalized)) {
    return INSTANT_NICHES[1];
  }
  if (/app|site|software|tech|saas|ia|dados|digital|código|plataforma/.test(normalized)) {
    return INSTANT_NICHES[2];
  }
  if (/serviço|consultoria|agência|limpeza|manutenção|design|marketing/.test(normalized)) {
    return INSTANT_NICHES[3];
  }
  if (/saúde|pilates|yoga|ginásio|massagem|terapia|treino|bem-estar/.test(normalized)) {
    return INSTANT_NICHES[4];
  }
  if (/kids|criança|brinquedo|escola|artesanato|aula|jogo|oficina/.test(normalized)) {
    return INSTANT_NICHES[5];
  }
  return INSTANT_NICHES[0];
}

function toTitleBrandName(rawIdea: string): string {
  const cleaned = rawIdea
    .trim()
    .replace(/[^\p{L}\p{N}\s&-]/gu, '')
    .replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const words = cleaned.split(' ').slice(0, 3);
  return words
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

export function generateInstantCompanyPreview(
  customIdea?: string,
  nicheId?: string,
  variationSeed = 0
): InstantCompanyPreview {
  const trimmedIdea = (customIdea || '').trim();
  const explicitPreset = nicheId
    ? INSTANT_NICHES.find((n) => n.id === nicheId)
    : undefined;
  const preset = explicitPreset || (trimmedIdea ? inferNicheFromIdeaText(trimmedIdea) : INSTANT_NICHES[0]);

  const idx = Math.abs(Math.floor(variationSeed));
  const presetName = preset.sampleNames[idx % preset.sampleNames.length];
  const derivedName = trimmedIdea ? toTitleBrandName(trimmedIdea) : '';
  const companyName = derivedName && derivedName.length >= 3 ? derivedName : presetName;

  const slogan = preset.sampleSlogans[idx % preset.sampleSlogans.length];
  const colorPreset = COLOR_PRESETS[preset.colorPresetId] || COLOR_PRESETS.moderna;
  const palette: [string, string, string, string] = [
    colorPreset.paletteColors[0] || '#047857',
    colorPreset.paletteColors[1] || '#10B981',
    colorPreset.paletteColors[2] || '#34D399',
    colorPreset.paletteColors[3] || '#ECFDF5',
  ];

  const productService = trimmedIdea
    ? `${trimmedIdea} (${preset.productService.toLowerCase()})`
    : preset.productService;

  const metrics = computeFinancialMetrics({
    averagePrice: preset.averagePrice,
    expectedClients: preset.expectedClients,
    unitCost: preset.unitCost,
    fixedCosts: preset.fixedCosts,
    initialInvestment: preset.initialInvestment,
  });

  return {
    nicheId: preset.id,
    nicheLabel: preset.label,
    variationIndex: idx,
    companyName,
    slogan,
    businessArea: preset.businessArea,
    style: preset.style,
    colorPresetId: preset.colorPresetId,
    palette,
    iconName: preset.iconName,
    productName: trimmedIdea ? toTitleBrandName(trimmedIdea) || preset.productName : preset.productName,
    productService,
    targetAudience: preset.targetAudience,
    problemSolved: preset.problemSolved,
    location: 'Portugal & Online',
    averagePrice: preset.averagePrice,
    expectedClients: preset.expectedClients,
    unitCost: preset.unitCost,
    fixedCosts: preset.fixedCosts,
    initialInvestment: preset.initialInvestment,
    monthlyRevenue: metrics.revenue,
    monthlyProfit: metrics.estimatedProfit,
    breakEvenClients: metrics.breakEvenClients,
    profitMarginPercent: Math.round(metrics.profitMarginPercent),
    sampleSocialHeadline:
      preset.sampleSocialHeadlines[idx % preset.sampleSocialHeadlines.length],
    miniPlanPoints: [
      `Oferta principal: ${preset.productName} a €${preset.averagePrice}/unid.`,
      `Cliente ideal: ${preset.targetAudience}.`,
      `Meta inicial: ${preset.expectedClients} vendas/mês (~€${metrics.estimatedProfit.toLocaleString('pt-PT')} lucro).`,
    ],
  };
}

export function buildCompanyFromInstantPreview(
  preview: InstantCompanyPreview
): CompanyProfile {
  const base = createFreshProfile();
  const nowIso = new Date().toISOString();

  const generatedCalendar = generateCalendarFromFreeHours({
    freeDays: [0, 1, 2, 3, 4],
    freeStartHour: 9,
    freeEndHour: 17,
    maxTasksPerDay: 2,
    includeOptionals: false,
    mode: 'replace',
  });

  const initialProduct: ProductItem = {
    id: `prod-instant-${Date.now()}`,
    name: preview.productName,
    type: preview.businessArea === 'Serviços' ? 'Serviço' : 'Produto',
    category: preview.nicheLabel,
    price: preview.averagePrice,
    unitCost: preview.unitCost,
    stock: 25,
    minStockAlert: 5,
    description: preview.productService,
  };

  return {
    ...base,
    name: preview.companyName,
    businessArea: preview.businessArea,
    productService: preview.productService,
    targetAudience: preview.targetAudience,
    problemSolved: preview.problemSolved,
    location: preview.location,
    isCalendarCompleted: true,
    calendarSetupRewarded: true,
    weeklyCalendar: generatedCalendar.blocks,
    calendarSettings: generatedCalendar.calendarSettings,
    brand: {
      ...base.brand,
      colors: preview.colorPresetId,
      customPalette: [...preview.palette],
      style: preview.style,
      slogan: preview.slogan,
      logoIcon: preview.iconName,
    },
    financials: {
      ...base.financials,
      averagePrice: preview.averagePrice,
      expectedClients: preview.expectedClients,
      unitCost: preview.unitCost,
      fixedCosts: preview.fixedCosts,
      initialInvestment: preview.initialInvestment,
    },
    products: [initialProduct],
    checklist: {
      ...base.checklist,
      idea: true,
      product: true,
      identity: true,
      targetAudience: true,
      finances: true,
    },
    activityHistory: [
      {
        id: `act-instant-${Date.now()}`,
        timestamp: nowIso,
        category: 'empresa',
        title: `Empresa criada em Modo 30s: ${preview.companyName}`,
        detail: `Setor ${preview.businessArea} · Lucro estimado €${preview.monthlyProfit}/mês`,
      },
    ],
    updatedAt: nowIso,
  };
}
