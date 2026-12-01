import { COLOR_PRESETS, STYLE_CONFIGS } from '../data/brandTemplates';
import {
  BrandAnalysisProfile,
  BrandStyle,
  BusinessArea,
  CompanyProfile,
  MockupCategoryId,
  MockupTemplateDefinition,
  MockupVariantConfig,
  SectorFocus,
} from '../types';

export interface MockupCategoryMeta {
  id: MockupCategoryId;
  label: string;
  shortDesc: string;
}

export const MOCKUP_CATEGORIES: MockupCategoryMeta[] = [
  {
    id: 'papelaria',
    label: 'Papelaria',
    shortDesc: 'Cartões, envelopes, papel timbrado e pastas',
  },
  {
    id: 'embalagens',
    label: 'Embalagens',
    shortDesc: 'Caixas, sacos, etiquetas e recipientes',
  },
  {
    id: 'digital',
    label: 'Digital',
    shortDesc: 'Website, app móvel, redes e assinatura',
  },
  {
    id: 'vestuario',
    label: 'Vestuário',
    shortDesc: 'T-shirts, sweatshirts, bonés e uniformes',
  },
  {
    id: 'publicidade',
    label: 'Publicidade',
    shortDesc: 'Outdoors, cartazes, banners e anúncios',
  },
  {
    id: 'espacos',
    label: 'Espaços Comerciais',
    shortDesc: 'Fachadas, letreiros e decoração interior',
  },
];

function parseHexRgb(hex: string): [number, number, number] {
  const clean = (hex || '').replace('#', '').trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16) || 0,
      parseInt(clean[1] + clean[1], 16) || 0,
      parseInt(clean[2] + clean[2], 16) || 0,
    ];
  }
  if (clean.length >= 6) {
    return [
      parseInt(clean.slice(0, 2), 16) || 0,
      parseInt(clean.slice(2, 4), 16) || 0,
      parseInt(clean.slice(4, 6), 16) || 0,
    ];
  }
  return [15, 23, 42];
}

export function getContrastTextColor(bgHex: string): '#0F172A' | '#FFFFFF' {
  const [r, g, b] = parseHexRgb(bgHex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#0F172A' : '#FFFFFF';
}

export function hexWithAlpha(hex: string, alpha: number): string {
  const [r, g, b] = parseHexRgb(hex);
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${clamped})`;
}

export function detectSectorFocus(profile: CompanyProfile): {
  focus: SectorFocus;
  label: string;
} {
  const area: BusinessArea =
    (profile.businessArea && profile.businessArea !== 'Outro'
      ? profile.businessArea
      : undefined) ||
    profile.brand?.businessType ||
    'Outro';
  const haystack = `${profile.name || ''} ${profile.productService || ''} ${profile.description || ''}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (
    /\b(roupas?|moda|vestuario|t-?shirts?|hoodies?|tenis|calcado|ateliers?|alfaiat[a-z]*|fashion|streetwear|bijuteria)\b/.test(
      haystack
    )
  ) {
    return { focus: 'fashion', label: 'Moda & Vestuário' };
  }

  if (
    /\b(cosmetic[a-z]*|perfum[a-z]*|cremes?|serums?|maquilhagem|skincare|cabelos?|estetica|spas?|velas?|sabonetes?)\b/.test(
      haystack
    ) ||
    area === 'Beleza' ||
    area === 'Saúde'
  ) {
    return {
      focus: 'cosmetics',
      label: area === 'Saúde' ? 'Saúde & Bem-Estar' : 'Cosmética & Beleza',
    };
  }

  if (
    area === 'Restaurante' ||
    /\b(restaurantes?|cafes?|cafetarias?|padarias?|pastelarias?|gastronomia|pizzas?|hamburgueres?|doces?|bebidas?|bar|bistros?|catering)\b/.test(
      haystack
    )
  ) {
    return { focus: 'food', label: 'Restauração & Gastronomia' };
  }

  if (
    area === 'Tecnologia' ||
    /\b(software|saas|apps?|aplicac[a-z]*|tecnologia|ia|dados|digital|plataformas?|cloud|ciberseguranca|robot[a-z]*)\b/.test(
      haystack
    )
  ) {
    return { focus: 'tech', label: 'Tecnologia & Software' };
  }

  if (
    area === 'Desporto' ||
    /\b(ginasios?|treinos?|fitness|desporto|padel|yoga|corrida|suplementos?)\b/.test(
      haystack
    )
  ) {
    return { focus: 'sports', label: 'Desporto & Fitness' };
  }

  if (
    area === 'Artesanato' ||
    /\b(artesanato|ceramica|madeira|manual|feito a mao|decoracao)\b/.test(haystack)
  ) {
    return { focus: 'craft', label: 'Artesanato & Design' };
  }

  if (
    area === 'Serviços' ||
    area === 'Educação' ||
    /\b(agencias?|marketing|consultoria|contabilidade|ensino|formacao|cursos?|arquitetura|design)\b/.test(
      haystack
    )
  ) {
    return {
      focus: 'agency',
      label: area === 'Educação' ? 'Educação & Formação' : 'Agência & Serviços',
    };
  }

  if (area === 'Loja') {
    return { focus: 'fashion', label: 'Retalho & Marca Própria' };
  }

  return { focus: 'general', label: area || 'Negócio Multisetor' };
}

function resolveTypography(style: BrandStyle): BrandAnalysisProfile['typography'] {
  switch (style) {
    case 'Minimalista':
      return {
        headingFontCss: '"Plus Jakarta Sans", "Outfit", sans-serif',
        bodyFontCss: '"Plus Jakarta Sans", sans-serif',
        canvasHeadingFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        canvasBodyFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        nameLetterSpacing: '0.24em',
        uppercaseName: true,
        headingWeight: '300',
        isSerif: false,
        label: 'Geométrica Leve · Espaçamento Alargado',
      };
    case 'Elegante':
      return {
        headingFontCss: '"Playfair Display", Georgia, serif',
        bodyFontCss: '"Plus Jakarta Sans", Georgia, serif',
        canvasHeadingFamily: '"Playfair Display", Georgia, serif',
        canvasBodyFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        nameLetterSpacing: '0.06em',
        uppercaseName: false,
        headingWeight: '700',
        isSerif: true,
        label: 'Serifada Editorial · Prestígio Clássico',
      };
    case 'Jovem':
      return {
        headingFontCss: '"Outfit", "Poppins", sans-serif',
        bodyFontCss: '"Plus Jakarta Sans", sans-serif',
        canvasHeadingFamily: 'Outfit, Poppins, Arial, sans-serif',
        canvasBodyFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        nameLetterSpacing: '-0.02em',
        uppercaseName: true,
        headingWeight: '900',
        isSerif: false,
        label: 'Display Urbana · Alto Contraste',
      };
    case 'Profissional':
      return {
        headingFontCss: '"Plus Jakarta Sans", sans-serif',
        bodyFontCss: '"Plus Jakarta Sans", sans-serif',
        canvasHeadingFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        canvasBodyFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        nameLetterSpacing: '0.03em',
        uppercaseName: false,
        headingWeight: '700',
        isSerif: false,
        label: 'Corporativa Estruturada · SemiBold',
      };
    case 'Divertido':
      return {
        headingFontCss: '"Outfit", "Poppins", sans-serif',
        bodyFontCss: '"Plus Jakarta Sans", sans-serif',
        canvasHeadingFamily: 'Outfit, Poppins, Arial, sans-serif',
        canvasBodyFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        nameLetterSpacing: '-0.01em',
        uppercaseName: false,
        headingWeight: '800',
        isSerif: false,
        label: 'Expressiva Amigável · Formas Suaves',
      };
    default:
      return {
        headingFontCss: '"Outfit", "Plus Jakarta Sans", sans-serif',
        bodyFontCss: '"Plus Jakarta Sans", sans-serif',
        canvasHeadingFamily: 'Outfit, "Plus Jakarta Sans", Arial, sans-serif',
        canvasBodyFamily: '"Plus Jakarta Sans", Arial, sans-serif',
        nameLetterSpacing: '-0.015em',
        uppercaseName: false,
        headingWeight: '800',
        isSerif: false,
        label: 'Neo-Grotesca Contemporânea · Bold',
      };
  }
}

export function analyzeBrandIdentity(
  profile: CompanyProfile,
  overrides?: {
    colors?: [string, string, string, string];
    brandName?: string;
    brandSlogan?: string;
    brandIcon?: string;
    uploadedLogoUrl?: string;
  }
): BrandAnalysisProfile {
  const preset = COLOR_PRESETS[profile.brand?.colors] || COLOR_PRESETS.natureza;
  const rawPalette =
    overrides?.colors || profile.brand?.customPalette || preset.paletteColors;
  const palette: [string, string, string, string] = [
    rawPalette[0] || preset.primary,
    rawPalette[1] || preset.secondary,
    rawPalette[2] || preset.accent,
    rawPalette[3] || preset.bgLight,
  ];

  const primaryColor = palette[0];
  const secondaryColor = palette[1];
  const accentColor = palette[2];
  const softBgColor = palette[3];

  const brandName = (overrides?.brandName ?? profile.name ?? '').trim() || 'A Tua Marca';
  const slogan =
    (overrides?.brandSlogan ?? profile.brand?.slogan ?? '').trim() ||
    'Qualidade pensada ao detalhe';
  const iconName = overrides?.brandIcon ?? profile.brand?.logoIcon ?? 'Sparkles';
  const uploadedLogoUrl = overrides?.uploadedLogoUrl ?? profile.brand?.uploadedLogoUrl;
  const style: BrandStyle = profile.brand?.style || 'Moderno';
  const styleConfig = STYLE_CONFIGS[style] || STYLE_CONFIGS.Moderno;
  const { focus, label: sectorFocusLabel } = detectSectorFocus(profile);

  const cleanDomain =
    brandName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '') || 'suamarca';

  const firstProduct = profile.products?.[0];
  const priceNum =
    firstProduct?.price ??
    (profile.financials?.averagePrice > 0 ? profile.financials.averagePrice : 29);

  const traits = [
    ...styleConfig.designKeywords.slice(0, 2),
    preset.name,
    sectorFocusLabel,
  ];

  return {
    brandName,
    slogan,
    iconName,
    uploadedLogoUrl,
    colorsId: profile.brand?.colors || 'natureza',
    palette,
    primaryColor,
    secondaryColor,
    accentColor,
    softBgColor,
    onPrimaryText: getContrastTextColor(primaryColor),
    onAccentText: getContrastTextColor(accentColor),
    style,
    typography: resolveTypography(style),
    sector: profile.businessArea || profile.brand?.businessType || 'Outro',
    sectorFocus: focus,
    sectorFocusLabel,
    personalityTraits: traits,
    voiceTone: styleConfig.voiceTone,
    contact: {
      domain: `www.${cleanDomain}.pt`,
      email: profile.contactEmail?.trim() || `contacto@${cleanDomain}.pt`,
      phone: profile.contactPhone?.trim() || '+351 912 345 678',
      location: profile.location?.trim() || 'Lisboa · Portugal',
      handle: `@${cleanDomain}`,
    },
    featuredOffering: {
      title: firstProduct?.name || profile.productService?.trim() || 'Coleção Assinatura',
      priceFormatted: `${priceNum.toLocaleString('pt-PT', {
        minimumFractionDigits: priceNum % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      })} €`,
      category: firstProduct?.category || sectorFocusLabel,
    },
  };
}

export const MOCKUP_TEMPLATES: MockupTemplateDefinition[] = [
  // 1. PAPELARIA
  {
    id: 'business-cards',
    category: 'papelaria',
    title: 'Cartões de Visita Premium',
    subtitle: 'Frente e verso empilhados em perspetiva de estúdio',
    materialSpec: 'Algodão 600gsm · Impressão de precisão',
    dimensionsSpec: '85 × 55 mm',
    sectorPriorities: { agency: 100, tech: 92, cosmetics: 82, fashion: 75, food: 72 },
    defaultReason: 'Primeiro ponto de contacto em reuniões e entregas.',
  },
  {
    id: 'envelope',
    category: 'papelaria',
    title: 'Envelope Corporativo DL',
    subtitle: 'Sobrescrito oficial com aba e selo da marca',
    materialSpec: 'Papel texturado 120gsm',
    dimensionsSpec: '220 × 110 mm',
    sectorPriorities: { agency: 90, cosmetics: 76, tech: 70, fashion: 68 },
    defaultReason: 'Valoriza envios de propostas, convites e faturas.',
  },
  {
    id: 'letterhead',
    category: 'papelaria',
    title: 'Papel Timbrado / Carta Oficial',
    subtitle: 'Folha A4 estruturada ou carta de apresentação',
    materialSpec: 'Offset premium 100gsm',
    dimensionsSpec: '210 × 297 mm (A4)',
    sectorPriorities: { food: 94, agency: 92, cosmetics: 80, tech: 70 },
    sectorReasonMap: {
      food: 'Ideal como carta de menu ou proposta de catering.',
      agency: 'Indispensável para propostas comerciais e contratos.',
    },
    defaultReason: 'Comunicação institucional com grelha editorial limpa.',
  },
  {
    id: 'folder',
    category: 'papelaria',
    title: 'Pasta Empresarial A4',
    subtitle: 'Capa de apresentação aberta com bolsa interior',
    materialSpec: 'Cartolina mate 350gsm',
    dimensionsSpec: '225 × 310 mm',
    sectorPriorities: { agency: 98, tech: 84, craft: 70 },
    defaultReason: 'Reúne catálogos, orçamentos e apresentações comerciais.',
  },

  // 2. EMBALAGENS
  {
    id: 'rigid-box',
    category: 'embalagens',
    title: 'Caixa Rígida de Produto 3D',
    subtitle: 'Caixa cúbica isométrica em estúdio fotográfico real',
    materialSpec: 'Cartão rígido revestido mate',
    dimensionsSpec: '220 × 220 × 110 mm',
    usesStudioPhoto: true,
    sectorPriorities: { cosmetics: 98, fashion: 95, food: 92, craft: 92, tech: 74 },
    sectorReasonMap: {
      fashion: 'Experiência de unboxing memorável para encomendas.',
      food: 'Apresentação higienizada para entregas e pastelaria.',
      cosmetics: 'Proteção sofisticada para kits e frascos.',
    },
    defaultReason: 'Eleva a perceção de valor no momento da entrega.',
  },
  {
    id: 'shopping-bag',
    category: 'embalagens',
    title: 'Saco de Loja / Boutique',
    subtitle: 'Saco vertical com cordões e profundidade lateral',
    materialSpec: 'Papel kraft laminado 210gsm',
    dimensionsSpec: '260 × 340 × 110 mm',
    sectorPriorities: { fashion: 99, cosmetics: 94, food: 88, craft: 90 },
    defaultReason: 'Transforma cada cliente em embaixador na rua.',
  },
  {
    id: 'hang-tag',
    category: 'embalagens',
    title: 'Etiqueta de Produto & Preço',
    subtitle: 'Etiqueta perfurada com ilhó metálico e cordel',
    materialSpec: 'Cartolina reciclada 400gsm',
    dimensionsSpec: '55 × 90 mm',
    sectorPriorities: { fashion: 100, craft: 94, cosmetics: 89, sports: 82 },
    defaultReason: 'Assinatura direta aplicada em peças e embalagens.',
  },
  {
    id: 'vessel-packaging',
    category: 'embalagens',
    title: 'Embalagem & Caneca de Estúdio',
    subtitle: 'Recipiente ou caneca cerâmica em fotografia de estúdio',
    materialSpec: 'Cerâmica esmaltada / Frasco mate',
    dimensionsSpec: '350 ml · Edição estúdio',
    usesStudioPhoto: true,
    sectorPriorities: { cosmetics: 100, food: 96, craft: 88, agency: 72 },
    sectorReasonMap: {
      cosmetics: 'Frasco de assinatura desenhado para linhas de cuidado e beleza.',
      food: 'Caneca e copo oficial da marca em fotografia de estúdio.',
    },
    defaultReason: 'Objeto físico tangível com aplicação curva da marca.',
  },

  // 3. DIGITAL
  {
    id: 'website-desktop',
    category: 'digital',
    title: 'Website Institucional Desktop',
    subtitle: 'Montra digital responsiva com catálogo e proposta de valor',
    materialSpec: 'Ecrã 16:10 Retina · Interface Web',
    dimensionsSpec: '1440 × 900 px',
    sectorPriorities: { tech: 100, agency: 96, fashion: 84, cosmetics: 82, food: 78 },
    defaultReason: 'Base digital central para converter visitantes em clientes.',
  },
  {
    id: 'mobile-app',
    category: 'digital',
    title: 'Aplicação Móvel em Perspetiva',
    subtitle: 'Interface móvel projetada em smartphone de estúdio real',
    materialSpec: 'Ecrã OLED angular · Reflexo de vidro',
    dimensionsSpec: 'Mobile App / PWA',
    usesStudioPhoto: true,
    sectorPriorities: { tech: 100, sports: 92, food: 84, fashion: 82, agency: 80 },
    defaultReason: 'Mostra a experiência direta no telemóvel do cliente.',
  },
  {
    id: 'social-post',
    category: 'digital',
    title: 'Publicação de Redes Sociais',
    subtitle: 'Layout editorial quadrado pronto para feed comercial',
    materialSpec: 'Formato digital 1:1',
    dimensionsSpec: '1080 × 1080 px',
    sectorPriorities: { agency: 95, fashion: 92, cosmetics: 92, food: 90, sports: 88 },
    defaultReason: 'Garante coerência visual em todas as campanhas semanais.',
  },
  {
    id: 'email-signature',
    category: 'digital',
    title: 'Assinatura de Email Profissional',
    subtitle: 'Rodapé corporativo com logótipo, cargo e contactos',
    materialSpec: 'HTML responsivo para clientes de email',
    dimensionsSpec: '600 × 180 px',
    sectorPriorities: { agency: 94, tech: 94, cosmetics: 70 },
    defaultReason: 'Reforça credibilidade em cada email comercial enviado.',
  },

  // 4. VESTUÁRIO
  {
    id: 'tshirt-flatlay',
    category: 'vestuario',
    title: 'T-Shirt Algodão Studio',
    subtitle: 'Estampa integrada nas dobras reais do tecido em estúdio',
    materialSpec: 'Algodão penteado 220gsm · Serigrafia',
    dimensionsSpec: 'Corte regular unissexo',
    usesStudioPhoto: true,
    sectorPriorities: { fashion: 100, sports: 96, craft: 82, food: 76, tech: 76 },
    defaultReason: 'Peça principal para coleção própria ou merchandising.',
  },
  {
    id: 'sweatshirt',
    category: 'vestuario',
    title: 'Sweatshirt Heavyweight',
    subtitle: 'Camisola de gola redonda ou capuz com bordado peitoral',
    materialSpec: 'Algodão cardado 340gsm',
    dimensionsSpec: 'Unissexo · Bordado frontal',
    sectorPriorities: { fashion: 94, sports: 95, tech: 84 },
    defaultReason: 'Peça de alto conforto e prestígio para equipa ou loja.',
  },
  {
    id: 'cap',
    category: 'vestuario',
    title: 'Boné Estruturado Bordado',
    subtitle: 'Boné em sarja com emblema frontal em relevo',
    materialSpec: 'Sarja de algodão · Bordado 3D',
    dimensionsSpec: 'Tamanho ajustável',
    sectorPriorities: { sports: 92, fashion: 88, food: 74 },
    defaultReason: 'Acessório versátil para visibilidade exterior da marca.',
  },
  {
    id: 'uniform',
    category: 'vestuario',
    title: 'Uniforme & Avental Profissional',
    subtitle: 'Fardamento operacional adaptado ao teu atendimento',
    materialSpec: 'Tela resistente antimancha 260gsm',
    dimensionsSpec: 'Uso operacional diário',
    sectorPriorities: { food: 98, craft: 90, cosmetics: 84, agency: 70 },
    sectorReasonMap: {
      food: 'Avental de sala e cozinha com identidade imediata da casa.',
      craft: 'Avental de oficina resistente para criação e atendimento.',
    },
    defaultReason: 'Identifica a equipa com postura profissional e unificada.',
  },

  // 5. PUBLICIDADE
  {
    id: 'outdoor-billboard',
    category: 'publicidade',
    title: 'Outdoor Urbano 4×3m',
    subtitle: 'Painel exterior em estrutura metálica com iluminação noturna',
    materialSpec: 'Lona vinílica anti-UV · Focos LED',
    dimensionsSpec: '4000 × 3000 mm',
    sectorPriorities: { agency: 88, sports: 84, food: 82, tech: 80 },
    defaultReason: 'Projeção da campanha à escala urbana com máxima leitura.',
  },
  {
    id: 'street-poster',
    category: 'publicidade',
    title: 'Cartaz Mupi / Exposição A2',
    subtitle: 'Cartaz emoldurado com vidro e reflexo diagonal suave',
    materialSpec: 'Papel couché 170gsm · Moldura alumínio',
    dimensionsSpec: '420 × 594 mm (A2)',
    sectorPriorities: { fashion: 86, food: 84, cosmetics: 84, sports: 84 },
    defaultReason: 'Perfeito para lançamentos, montras e eventos locais.',
  },
  {
    id: 'rollup-banner',
    category: 'publicidade',
    title: 'Banner Roll-Up de Eventos',
    subtitle: 'Expositor vertical retrátil em base de alumínio escovado',
    materialSpec: 'Tela blackout mate 300gsm',
    dimensionsSpec: '850 × 2000 mm',
    sectorPriorities: { agency: 92, tech: 88, sports: 82 },
    defaultReason: 'Presença imediata em feiras, stands e apresentações.',
  },
  {
    id: 'digital-ad',
    category: 'publicidade',
    title: 'Anúncio Digital Patrocinado',
    subtitle: 'Banner de performance com produto, oferta e botão de ação',
    materialSpec: 'Criativo web · Alta legibilidade',
    dimensionsSpec: '1200 × 628 px',
    sectorPriorities: { tech: 92, agency: 90, fashion: 82, cosmetics: 82 },
    defaultReason: 'Comunica oferta principal e preço com clareza comercial.',
  },

  // 6. ESPAÇOS COMERCIAIS
  {
    id: 'storefront',
    category: 'espacos',
    title: 'Fachada Comercial & Montra',
    subtitle: 'Frente de loja arquitetónica com toldo e lettering em vidro',
    materialSpec: 'Alumínio lacado e vinil fosco',
    dimensionsSpec: 'Frente comercial 4,5 m',
    sectorPriorities: { food: 97, fashion: 93, cosmetics: 90, craft: 88 },
    defaultReason: 'Atrai clientes à distância na rua com identidade clara.',
  },
  {
    id: 'illuminated-sign',
    category: 'espacos',
    title: 'Letreiro Luminoso 3D',
    subtitle: 'Placa de parede com afastadores inox e halo LED indireto',
    materialSpec: 'Acrílico 10mm · Aço escovado',
    dimensionsSpec: '900 × 450 mm',
    sectorPriorities: { food: 92, cosmetics: 90, agency: 86, tech: 84 },
    defaultReason: 'Presença nobre à entrada de escritórios, lojas ou salas.',
  },
  {
    id: 'interior-wall',
    category: 'espacos',
    title: 'Decoração de Interiores & Receção',
    subtitle: 'Balcão arquitetónico em madeira e parede com emblema',
    materialSpec: 'Madeira de carvalho & pedra natural',
    dimensionsSpec: 'Área de receção 3,2 m',
    sectorPriorities: { cosmetics: 94, agency: 90, food: 84, fashion: 84 },
    defaultReason: 'Cria ambiente de estúdio memorável assim que o cliente entra.',
  },
  {
    id: 'window-decal',
    category: 'espacos',
    title: 'Sinalética & Placa de Entrada',
    subtitle: 'Placa de receção e horários gravada em metal ou vidro',
    materialSpec: 'Latão escovado / Vidro temperado',
    dimensionsSpec: '350 × 250 mm',
    sectorPriorities: { agency: 84, cosmetics: 82, food: 80, tech: 78 },
    defaultReason: 'Organiza o espaço físico mantendo consistência absoluta.',
  },
];

export interface CuratedMockupItem {
  template: MockupTemplateDefinition;
  relevanceScore: number;
  isRecommended: boolean;
  reason: string;
}

export function getCuratedMockupsForBrand(
  analysis: BrandAnalysisProfile
): CuratedMockupItem[] {
  const focus = analysis.sectorFocus;

  const scored = MOCKUP_TEMPLATES.map((template) => {
    const score = template.sectorPriorities[focus] ?? 65;
    const reason = template.sectorReasonMap?.[focus] || template.defaultReason;
    return {
      template,
      relevanceScore: score,
      isRecommended: score >= 85,
      reason,
    };
  });

  scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
  return scored;
}

const VARIATION_PRESETS: MockupVariantConfig[] = [
  {
    index: 0,
    label: 'Estúdio Neutro',
    surfaceTone: 'neutral',
    angleLabel: 'Ângulo Principal',
  },
  {
    index: 1,
    label: 'Paleta da Marca',
    surfaceTone: 'brand',
    angleLabel: 'Composição Editorial',
  },
  {
    index: 2,
    label: 'Acabamento Escuro',
    surfaceTone: 'dark',
    angleLabel: 'Contraste Spotlight',
  },
];

export function getMockupVariationConfig(
  variationIndex: number,
  studioLighting: 'light' | 'dark'
): MockupVariantConfig {
  const idx = ((variationIndex % VARIATION_PRESETS.length) + VARIATION_PRESETS.length) % VARIATION_PRESETS.length;
  const base = VARIATION_PRESETS[idx];
  if (idx === 0 && studioLighting === 'dark') {
    return {
      ...base,
      surfaceTone: 'dark',
      label: 'Estúdio Spotlight',
    };
  }
  return base;
}
