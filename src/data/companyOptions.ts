import { BusinessArea } from '../types';

export interface CompanyArchetype {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  businessArea: BusinessArea;
  productService: string;
  targetAudience: string;
  problemSolved: string;
  location: string;
  averagePrice: number;
  expectedClients: number;
  initialInvestment: number;
  fixedCosts: number;
  monthlySalesTarget: number;
}

export interface ProblemOption {
  id: string;
  category: 'clientes' | 'financas' | 'organizacao' | 'ideia' | 'vendas' | 'marketing' | 'marca';
  categoryLabel: string;
  title: string;
  description: string;
}

export const COMPANY_ARCHETYPES: CompanyArchetype[] = [
  {
    id: 'ecowear-moda',
    name: 'EcoWear',
    emoji: '🌿',
    tagline: 'Moda sustentável para um futuro melhor',
    businessArea: 'Loja',
    productService: 'Vestuário e acessórios em algodão orgânico e tecidos reciclados com pegada neutra de carbono.',
    targetAudience: 'Consumidores conscientes, jovens e adultos que valorizam sustentabilidade e estilo minimalista.',
    problemSolved: 'O fast fashion gera poluição massiva e peças de baixa durabilidade sem transparência ética.',
    location: 'Lisboa & Loja Online',
    averagePrice: 45,
    expectedClients: 120,
    initialInvestment: 5000,
    fixedCosts: 650,
    monthlySalesTarget: 5400,
  },
  {
    id: 'cafe-especialidade',
    name: 'Aroma & Grão',
    emoji: '☕',
    tagline: 'Cafetaria de especialidade e brunch saudável',
    businessArea: 'Restaurante',
    productService: 'Cafetaria de especialidade com grãos de torra própria, pastelaria artesanal e brunch.',
    targetAudience: 'Trabalhadores remotos, estudantes e apreciadores de café autêntico de qualidade.',
    problemSolved: 'Falta de espaços calmos com café de excelência e opções de refeições saudáveis e rápidas na zona.',
    location: 'Porto (Centro)',
    averagePrice: 14,
    expectedClients: 250,
    initialInvestment: 7500,
    fixedCosts: 850,
    monthlySalesTarget: 3500,
  },
  {
    id: 'software-saas',
    name: 'NexusTask',
    emoji: '💻',
    tagline: 'Software ágil de gestão para freelancers e microempresas',
    businessArea: 'Tecnologia',
    productService: 'Plataforma SaaS web e mobile para organização de tarefas, horas e faturação de freelancers.',
    targetAudience: 'Consultores, designers, programadores e pequenas agências de serviços digitais.',
    problemSolved: 'Ferramentas de gestão tradicionais são caras, complexas e cheias de funcionalidades desnecessárias.',
    location: '100% Online / Remoto',
    averagePrice: 29,
    expectedClients: 130,
    initialInvestment: 2500,
    fixedCosts: 380,
    monthlySalesTarget: 3770,
  },
  {
    id: 'loja-sustentavel',
    name: 'EcoVeste',
    emoji: '🛍️',
    tagline: 'Moda minimalista e ética em algodão 100% orgânico',
    businessArea: 'Loja',
    productService: 'Vestuário e acessórios essenciais duradouros feitos com matérias-primas recicladas e orgânicas.',
    targetAudience: 'Consumidores conscientes dos 22 aos 45 anos que valorizam sustentabilidade e estilo intemporal.',
    problemSolved: 'Dificuldade em encontrar moda sustentável de alta durabilidade a preços justos sem greenwashing.',
    location: 'Loja Online com entregas em Portugal e Espanha',
    averagePrice: 38,
    expectedClients: 90,
    initialInvestment: 4500,
    fixedCosts: 520,
    monthlySalesTarget: 3420,
  },
  {
    id: 'consultoria-b2b',
    name: 'PrimeConsult',
    emoji: '💼',
    tagline: 'Assessoria de otimização de custos e processos para PMEs',
    businessArea: 'Serviços',
    productService: 'Consultoria estratégica em blocos de 4 sessões com plano de ação detalhado e acompanhamento.',
    targetAudience: 'Proprietários de pequenas empresas, restaurantes e lojas locais que querem aumentar a rentabilidade.',
    problemSolved: 'Pequenos empresários trabalham demasiado no operacional e não têm tempo nem método para otimizar margens.',
    location: 'Lisboa & Remoto',
    averagePrice: 160,
    expectedClients: 22,
    initialInvestment: 1500,
    fixedCosts: 320,
    monthlySalesTarget: 3520,
  },
  {
    id: 'clinica-saude',
    name: 'Lumina Bem-Estar',
    emoji: '🏥',
    tagline: 'Fisioterapia preventiva, postura e saúde integrativa',
    businessArea: 'Saúde',
    productService: 'Consultas de fisioterapia, reabilitação postural e planos de mobilidade para profissionais sedentários.',
    targetAudience: 'Trabalhadores de escritório com dores crónicas de postura, desportistas amadores e seniores ativos.',
    problemSolved: 'Longas esperas no sistema de saúde e tratamentos impessoais focados apenas em sintomas em vez da causa.',
    location: 'Coimbra & Centro',
    averagePrice: 45,
    expectedClients: 80,
    initialInvestment: 5000,
    fixedCosts: 680,
    monthlySalesTarget: 3600,
  },
  {
    id: 'academia-educacao',
    name: 'FuturoPrático',
    emoji: '📚',
    tagline: 'Formação executiva rápida e prática para transição de carreira',
    businessArea: 'Educação',
    productService: 'Workshops intensivos de fim de semana com certificação prática em competências digitais de alta procura.',
    targetAudience: 'Profissionais à procura de reconversão profissional e recém-licenciados que querem experiência real.',
    problemSolved: 'Cursos universitários e formações teóricas que não ensinam o que o mercado de trabalho realmente exige.',
    location: 'Plataforma Online / Híbrido',
    averagePrice: 75,
    expectedClients: 45,
    initialInvestment: 2000,
    fixedCosts: 350,
    monthlySalesTarget: 3375,
  },
];

export const NAME_SUGGESTIONS_BY_AREA: Record<BusinessArea, string[]> = {
  Tecnologia: ['NexusTask', 'ByteFlow', 'OmniLogic', 'CloudSync'],
  Restaurante: ['Aroma & Grão', 'Sabor D\'Ouro', 'Grão & Mesa', 'Tasca Moderna'],
  Loja: ['EcoVeste', 'NaturaStore', 'MinimalBoutique', 'PuraEssência'],
  Serviços: ['PrimeConsult', 'NexoGestão', 'ApexSoluções', 'PrumoPro'],
  Educação: ['FuturoPrático', 'PráticaCursos', 'SkillForge', 'LuminaCursos'],
  Desporto: ['VitalFit', 'MoveStudio', 'ApexPerformance', 'RitmoAtivo'],
  Beleza: ['Studio Glam', 'AuraEstética', 'PurezaGlow', 'HarmoniaVisual'],
  Saúde: ['LuminaSaúde', 'VitalisClinic', 'CuraIntegrativa', 'EquilíbrioTotal'],
  Artesanato: ['AlmaCriativa', 'Barro & Mão', 'TramaViva', 'OficinaReal'],
  Outro: ['NovaVanguarda', 'PontoFocal', 'BaseSólida', 'EixoGlobal'],
};

export const PRODUCT_SUGGESTIONS_BY_AREA: Record<BusinessArea, string[]> = {
  Tecnologia: [
    'Plataforma SaaS por subscrição mensal para gestão e faturação',
    'Desenvolvimento de aplicações móveis e web sob medida',
    'Consultoria técnica de cibersegurança e infraestrutura em nuvem',
    'Automação de fluxos de trabalho e integrações de software',
  ],
  Restaurante: [
    'Cafetaria de especialidade com grãos de torra própria e pastelaria artesanal',
    'Menu de almoço executivo diário com ingredientes biológicos locais',
    'Serviço de catering gourmet para eventos empresariais e privados',
    'Experiências de degustação de vinhos e tábuas de queijos artesanais',
  ],
  Loja: [
    'Vestuário e acessórios minimalistas em algodão 100% orgânico',
    'Artigos de decoração artesanal e utilitários para casa',
    'Cosmética natural e produtos de higiene sem plástico descartável',
    'Kits temáticos de presentes sustentáveis de comércio justo',
  ],
  Serviços: [
    'Consultoria individual de planeamento financeiro e corte de custos',
    'Assessoria completa de marketing de conteúdo e gestão de redes sociais',
    'Auditoria de processos internos e organização de operações de equipa',
    'Serviço de contabilidade e otimização fiscal para pequenos negócios',
  ],
  Educação: [
    'Workshops intensivos de fim de semana com acompanhamento prático',
    'Cursos online em vídeo com comunidade de alunos e projetos reais',
    'Mentoria individual semanal (1-para-1) para transição de carreira',
    'Programas de formação executiva sob medida para equipas empresariais',
  ],
  Desporto: [
    'Treino personalizado (PT) adaptado a objetivos de força e perda de peso',
    'Aulas em pequenos grupos de alta intensidade e postura correta',
    'Planos de acompanhamento físico e nutricional 100% online',
    'Programas de mobilidade e treino funcional para prevenção de lesões',
  ],
  Beleza: [
    'Tratamentos faciais de hidratação profunda e rejuvenescimento',
    'Corte, estilização e cuidados capilares com produtos naturais',
    'Design de sobrancelhas, micropigmentação e cuidados de pestanas',
    'Massagens de relaxamento muscular e drenagem linfática manual',
  ],
  Saúde: [
    'Consultas de fisioterapia e reabilitação postural individualizada',
    'Consultas de nutrição clínica com plano alimentar personalizado',
    'Acompanhamento psicológico e programas de gestão de stress e ansiedade',
    'Medicina preventiva e exames de rastreio de bem-estar integral',
  ],
  Artesanato: [
    'Peças de cerâmica artesanal utilitária e decorativa feitas no torno',
    'Bordados e peças têxteis personalizadas com motivos tradicionais',
    'Mobiliário em madeira maciça recuperada com acabamento natural',
    'Oficinas e workshops presenciais para aprender técnicas de artesanato',
  ],
  Outro: [
    'Soluções personalizadas sob consulta de acordo com as necessidades do cliente',
    'Produtos exclusivos de edição limitada com fabrico de alta qualidade',
    'Serviço de intermediação especializada com garantia de satisfação',
  ],
};

export const TARGET_AUDIENCE_OPTIONS = [
  'Particulares e Famílias (B2C)',
  'Pequenas e Médias Empresas (B2B)',
  'Profissionais e Especialistas (25 aos 45 anos)',
  'Jovens e Estudantes Universitários (18 aos 25 anos)',
  'Trabalhadores Remotos, Nómadas e Freelancers',
  'Proprietários de Negócios e Comerciantes Locais',
  'Comunidade e Residentes da Região de Proximidade',
  'Consumidores Conscientes focados em Sustentabilidade',
];

export const LOCATION_OPTIONS = [
  '100% Online / Remoto',
  'Lisboa e Vale do Tejo',
  'Porto e Região Norte',
  'Coimbra e Região Centro',
  'Faro e Algarve',
  'Espaço Físico / Loja de Proximidade',
  'Nacional (Todo o Portugal Continental e Ilhas)',
  'Mercado Internacional (União Europeia e Global)',
];

export const SCALE_PRESETS = [
  {
    id: 'freelancer',
    label: 'Micro / Freelance',
    averagePrice: 25,
    expectedClients: 40,
    initialInvestment: 1000,
    fixedCosts: 200,
    monthlySalesTarget: 1000,
  },
  {
    id: 'pme',
    label: 'PME / Loja Local',
    averagePrice: 45,
    expectedClients: 80,
    initialInvestment: 4500,
    fixedCosts: 650,
    monthlySalesTarget: 3600,
  },
  {
    id: 'b2b-premium',
    label: 'Serviço B2B Premium',
    averagePrice: 150,
    expectedClients: 25,
    initialInvestment: 2500,
    fixedCosts: 450,
    monthlySalesTarget: 3750,
  },
  {
    id: 'restauracao',
    label: 'Cafetaria / Restauração',
    averagePrice: 14,
    expectedClients: 250,
    initialInvestment: 7500,
    fixedCosts: 850,
    monthlySalesTarget: 3500,
  },
];

export const PROBLEM_OPTIONS: ProblemOption[] = [
  // 1. Clientes (Pilar Clientes)
  {
    id: 'prob-cli-1',
    category: 'clientes',
    categoryLabel: 'Clientes',
    title: 'Dificuldade em encontrar serviços de confiança',
    description: 'Os clientes perdem dias à procura de fornecedores sérios e recebem orçamentos confusos ou falta de resposta.',
  },
  {
    id: 'prob-cli-2',
    category: 'clientes',
    categoryLabel: 'Clientes',
    title: 'Atendimento impessoal e desatento',
    description: 'Falta de empatia e apoio próximo; o cliente sente-se apenas mais um número num sistema automatizado sem rosto.',
  },
  {
    id: 'prob-cli-3',
    category: 'clientes',
    categoryLabel: 'Clientes',
    title: 'Experiência frustrante de pós-venda',
    description: 'Após o pagamento, o suporte desaparece e o cliente fica desamparado quando surgem dúvidas ou problemas.',
  },

  // 2. Finanças (Pilar Finanças)
  {
    id: 'prob-fin-1',
    category: 'financas',
    categoryLabel: 'Finanças',
    title: 'Preços exorbitantes e taxas ocultas',
    description: 'As soluções existentes cobram valores desproporcionados e adicionam taxas escondidas na fatura final.',
  },
  {
    id: 'prob-fin-2',
    category: 'financas',
    categoryLabel: 'Finanças',
    title: 'Falta de retorno sobre o investimento (ROI)',
    description: 'Os clientes gastam orçamentos significativos sem qualquer garantia mensurável de impacto positivo.',
  },
  {
    id: 'prob-fin-3',
    category: 'financas',
    categoryLabel: 'Finanças',
    title: 'Barreiras financeiras de entrada',
    description: 'Obrigatoriedade de planos de adesão caros ou contratos anuais rígidos que afastam quem está a começar.',
  },

  // 3. Organização & Processos (Pilar Organização)
  {
    id: 'prob-org-1',
    category: 'organizacao',
    categoryLabel: 'Organização',
    title: 'Processos lentos, manuais e burocráticos',
    description: 'Perda de horas valiosas com formulários em papel, trocas infinitas de e-mails e atrasos na validação.',
  },
  {
    id: 'prob-org-2',
    category: 'organizacao',
    categoryLabel: 'Organização',
    title: 'Incumprimento frequente de prazos de entrega',
    description: 'Atrasos constantes e desculpas operacionais que prejudicam o planeamento e os compromissos dos clientes.',
  },
  {
    id: 'prob-org-3',
    category: 'organizacao',
    categoryLabel: 'Organização',
    title: 'Falta de comunicação e acompanhamento do estado',
    description: 'O cliente não sabe em que fase se encontra o seu pedido nem tem visibilidade sobre a data real de conclusão.',
  },

  // 4. Ideia & Produto (Pilar Ideia)
  {
    id: 'prob-ide-1',
    category: 'ideia',
    categoryLabel: 'Ideia',
    title: 'Complexidade desnecessária nos produtos existentes',
    description: 'As opções do mercado têm centenas de botões e configurações confusas quando o cliente só precisa do essencial.',
  },
  {
    id: 'prob-ide-2',
    category: 'ideia',
    categoryLabel: 'Ideia',
    title: 'Falta de alternativas éticas e sustentáveis',
    description: 'Dificuldade em encontrar produtos produzidos localmente, com materiais ecológicos e respeito ambiental genuíno.',
  },
  {
    id: 'prob-ide-3',
    category: 'ideia',
    categoryLabel: 'Ideia',
    title: 'Soluções genéricas que não servem a realidade local',
    description: 'Produtos globais que não estão adaptados à legislação, hábitos culturais ou métodos de pagamento portugueses.',
  },

  // 5. Vendas & Contratação (Pilar Vendas)
  {
    id: 'prob-ven-1',
    category: 'vendas',
    categoryLabel: 'Vendas',
    title: 'Processo de compra burocrático e cansativo',
    description: 'Muitos passos, chamadas desnecessárias e atrito antes de o cliente conseguir simplesmente comprar o que quer.',
  },
  {
    id: 'prob-ven-2',
    category: 'vendas',
    categoryLabel: 'Vendas',
    title: 'Demora na entrega de propostas de orçamento',
    description: 'Empresas que demoram uma ou duas semanas para responder a um pedido simples de cotação de serviços.',
  },

  // 6. Marketing & Informação (Pilar Marketing)
  {
    id: 'prob-mkt-1',
    category: 'marketing',
    categoryLabel: 'Marketing',
    title: 'Excesso de jargão técnico e pouca clareza',
    description: 'O cliente quer resolver um problema prático mas é bombardeado com termos técnicos sem entender o benefício.',
  },
  {
    id: 'prob-mkt-2',
    category: 'marketing',
    categoryLabel: 'Marketing',
    title: 'Dificuldade em comparar opções reais com transparência',
    description: 'Promessas milagrosas em publicidade que escondem letras miudinhas e criam desconfiança generalizada.',
  },

  // 7. Marca & Confiança (Pilar Marca)
  {
    id: 'prob-mar-1',
    category: 'marca',
    categoryLabel: 'Marca',
    title: 'Mercado dominado por marcas frias e corporativas',
    description: 'Falta de marcas humanas, autênticas e apaixonadas que criem uma relação genuína de amizade e confiança.',
  },
  {
    id: 'prob-mar-2',
    category: 'marca',
    categoryLabel: 'Marca',
    title: 'Falta de consistência e padrões visuais descuidados',
    description: 'Empresas amadoras com presença visual descuidada que transmitem desorganização e falta de rigor.',
  },
];
