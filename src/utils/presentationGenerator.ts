import { CompanyProfile } from '../types';
import { PresentationSlide } from './pptxExporter';

export type PresentationTone = 'investor' | 'commercial' | 'startup' | 'simple';

export interface GenerationOptions {
  tone?: PresentationTone;
  customPrompt?: string;
  generationIndex?: number;
}

export function generatePresentationDeck(
  profile: CompanyProfile,
  options: GenerationOptions = {}
): PresentationSlide[] {
  const { tone = 'investor', customPrompt = '', generationIndex = 0 } = options;

  const name = profile.name.trim() || 'A Minha Empresa';
  const slogan = profile.brand.slogan.trim() || 'Inovação e Qualidade ao Serviço do Cliente';
  const area = profile.businessArea || 'Serviços';
  const problem = profile.problemSolved.trim() || 'Dificuldade de acesso a soluções convenientes, acessíveis e de confiança no mercado atual.';
  const solution = profile.productService.trim() || 'Uma oferta diferenciada e moderna criada para entregar valor real com conveniência e excelência.';
  const audience = profile.targetAudience.trim() || 'Clientes exigentes à procura de conveniência, qualidade e atendimento personalizado.';
  const location = profile.location.trim() || 'Portugal';

  const safePositive = (val: unknown, fallback: number): number => {
    const n = typeof val === 'number' ? val : Number(val);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  const safeNonNegative = (val: unknown, fallback: number): number => {
    const n = typeof val === 'number' ? val : Number(val);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };

  // Cálculos financeiros sanitizados
  const avgPrice = safePositive(profile.financials?.averagePrice, 25);
  const clients = Math.floor(safePositive(profile.financials?.expectedClients, 50));
  const unitCost = safeNonNegative(profile.financials?.unitCost, 5);
  const fixedCosts = safeNonNegative(profile.financials?.fixedCosts, 600);
  const revenue = avgPrice * clients;
  const totalCosts = fixedCosts + unitCost * clients;
  const profit = revenue - totalCosts;
  const margin = revenue > 0 && Number.isFinite(profit) ? Math.round((profit / revenue) * 100) : 0;
  const contributionMargin = avgPrice - unitCost;
  const breakEven = contributionMargin > 0 ? Math.ceil(fixedCosts / contributionMargin) : 0;

  const channelsList = profile.marketingChannels && profile.marketingChannels.length > 0
    ? profile.marketingChannels.join(', ')
    : 'Redes Sociais, Google Meu Negócio, Passa-a-palavra e Parcerias Locais';

  const objective = (profile.primaryObjective || '').trim() || 'Alcançar a sustentabilidade operacional e consolidar uma base de clientes recorrentes.';

  // Variações de acordo com tom ou customPrompt
  const isInvestor = tone === 'investor' || customPrompt.toLowerCase().includes('investidor') || customPrompt.toLowerCase().includes('finanç');
  const isCommercial = tone === 'commercial' || customPrompt.toLowerCase().includes('comercial') || customPrompt.toLowerCase().includes('venda');
  const isStartup = tone === 'startup' || customPrompt.toLowerCase().includes('tech') || customPrompt.toLowerCase().includes('escal');
  const isSimple = tone === 'simple' || customPrompt.toLowerCase().includes('simples') || customPrompt.toLowerCase().includes('jovem');

  // Slide 1: Capa
  const slide1: PresentationSlide = {
    id: 'slide-1',
    slideNumber: 1,
    category: 'Apresentação Executiva',
    title: name,
    subtitle: slogan,
    contentPoints: [
      `Setor de Atuação: ${area}`,
      `Mercado Geográfico: ${location}`,
      `Foco Estratégico: ${isInvestor ? 'Crescimento e Rentabilidade' : isCommercial ? 'Satisfação e Valor para o Cliente' : 'Inovação e Posicionamento no Setor'}`,
      customPrompt ? `Ajuste Personalizado: "${customPrompt}"` : `Versão Gerada nº ${generationIndex + 1} • StartBiz Pitch Deck`,
    ],
    layoutType: 'cover',
  };

  // Slide 2: Problema
  const slide2: PresentationSlide = {
    id: 'slide-2',
    slideNumber: 2,
    category: 'Oportunidade & Dores',
    title: 'O Problema que Resolvemos',
    subtitle: 'Identificação da lacuna existente no mercado atual.',
    contentPoints: [
      `Dor Principal: ${problem}`,
      `Impacto nos Clientes: Falta de alternativas modernas, com preços transparentes e facilidade no processo de compra.`,
      `Momento de Mercado: O público de ${location} procura ativamente soluções com maior proximidade e agilidade.`,
      isInvestor
        ? 'Incompetência da concorrência tradicional em digitalizar o atendimento e responder a tempo.'
        : 'Clientes sentem frustração com processos burocráticos ou atendimento despersonalizado.',
    ],
    callout: {
      label: 'A Oportunidade',
      text: `Existe uma procura insatisfeita em ${area} por uma marca de confiança que una qualidade, rapidez e transparência.`,
    },
    layoutType: 'problem',
  };

  // Slide 3: Solução
  const slide3: PresentationSlide = {
    id: 'slide-3',
    slideNumber: 3,
    category: 'Proposta de Valor',
    title: 'A Nossa Solução',
    subtitle: `${name} como a escolha óbvia para o mercado.`,
    contentPoints: [
      `Proposta Central: ${solution}`,
      `Diferenciação: Atendimento consultivo focado na resolução rápida da necessidade do consumidor.`,
      `Simplicidade: Experiência sem atrito desde o primeiro contacto até à conclusão do serviço.`,
      `Garantia de Qualidade: Padrão rigoroso de entrega com acompanhamento pós-venda garantido.`,
    ],
    callout: {
      label: 'Proposta Única de Valor (UVP)',
      text: `"${slogan}" — combinando excelência com preços justos e processo descomplicado.`,
    },
    layoutType: 'solution',
  };

  // Slide 4: Público & Mercado
  const slide4: PresentationSlide = {
    id: 'slide-4',
    slideNumber: 4,
    category: 'Segmentação de Mercado',
    title: 'Público-Alvo & Mercado',
    subtitle: 'Para quem foi desenhada esta solução e onde atuamos.',
    contentPoints: [
      `Perfil do Cliente: ${audience}`,
      `Localização e Alcance: ${location} e zonas adjacentes com capacidade de expansão gradual.`,
      `Comportamento de Compra: Decisores que valorizam tempo, clareza nas opções e apoio fiável.`,
      isCommercial
        ? 'Foco direto no valor percebido e na facilidade de pagamento e contratação.'
        : 'Crescimento constante na procura por soluções neste segmento demográfico.',
    ],
    metrics: [
      { label: 'Setor', value: area, note: 'Área de especialização' },
      { label: 'Mercado', value: location, note: 'Raio de atuação prioritário' },
      { label: 'Meta Inicial', value: `${clients} clientes/mês`, note: 'Tração inicial validada' },
    ],
    layoutType: 'market',
  };

  // Slide 5: Marca & Posicionamento
  const slide5: PresentationSlide = {
    id: 'slide-5',
    slideNumber: 5,
    category: 'Identidade & Marca',
    title: 'Identidade & Posicionamento',
    subtitle: 'Como a marca se comunica e gera autoridade.',
    contentPoints: [
      `Tom da Marca: Estilo ${profile.brand.style} com linguagem clara e profissional.`,
      `Posicionamento: Não competimos apenas por preço baixo; posicionamo-nos por fiabilidade, reputação e entrega.`,
      `Comunicação: Presença consistente que inspira credibilidade e proximidade humana.`,
      `Slogan de Impacto: "${slogan}".`,
    ],
    callout: {
      label: 'Promessa de Marca',
      text: `${name} compromete-se a oferecer consistência e superar as expectativas em cada interação com o cliente.`,
    },
    layoutType: 'brand',
  };

  // Slide 6: Finanças & Modelo
  const slide6: PresentationSlide = {
    id: 'slide-6',
    slideNumber: 6,
    category: 'Viabilidade Financeira',
    title: 'Modelo de Negócio & Números',
    subtitle: 'Estrutura de receitas, margens e ponto de equilíbrio.',
    contentPoints: [
      `Ticket Médio Previsto: ${avgPrice} € por transação/cliente.`,
      `Volume Alvo: ${clients} clientes mensais para garantir sustentabilidade sólida.`,
      `Estrutura de Custos: ${fixedCosts} € em custos fixos mensais com controle rígido de despesas operacionais.`,
      `Margem de Segurança: Ponto de equilíbrio (break-even) atingido com apenas ${breakEven} clientes/mês.`,
    ],
    metrics: [
      { label: 'Faturação Prevista', value: `${revenue.toLocaleString('pt-PT')} €`, note: 'Faturação mensal estimada' },
      { label: 'Lucro Líquido Estimado', value: `${profit.toLocaleString('pt-PT')} €`, note: `${margin}% margem operacional` },
      { label: 'Ponto de Equilíbrio', value: `${breakEven} clientes`, note: 'Para cobrir custos fixos' },
    ],
    layoutType: 'finances',
  };

  // Slide 7: Go-to-Market & Divulgação
  const slide7: PresentationSlide = {
    id: 'slide-7',
    slideNumber: 7,
    category: 'Estratégia Go-To-Market',
    title: 'Marketing & Aquisição de Clientes',
    subtitle: 'Como atraímos, convertemos e fidelizamos o nosso público.',
    contentPoints: [
      `Canais de Ativação: ${channelsList}.`,
      `Estratégia Digital: Publicação de conteúdos de autoridade, prova social e avaliações de clientes satisfeitos.`,
      `Geração de Referências: Programa de recomendação "passa-a-palavra" com benefícios para clientes recorrentes.`,
      `Conversão Rápida: Atendimento imediato via WhatsApp e canais digitais para fechar vendas no primeiro contacto.`,
    ],
    callout: {
      label: 'Plano de Tração',
      text: `Concentrar 80% do esforço inicial nos canais de maior conversão direta e construir autoridade local em ${location}.`,
    },
    layoutType: 'marketing',
  };

  // Slide 8: Conclusão & Próximos Passos
  const nextStepsList = profile.nextSteps && profile.nextSteps.length > 0
    ? profile.nextSteps.slice(0, 3)
    : [
        'Lançamento dos canais oficiais e campanha inicial de divulgação',
        'Conquista dos primeiros clientes pagantes e recolha de testemunhos',
        'Otimização do processo de entrega e expansão de capacidade',
      ];

  const slide8: PresentationSlide = {
    id: 'slide-8',
    slideNumber: 8,
    category: 'Execução & Visão',
    title: 'Objetivos & Próximos Passos',
    subtitle: 'O plano de ação para transformar a visão em resultados.',
    contentPoints: [
      `Objetivo Primário: ${objective}`,
      ...nextStepsList.map((step, idx) => `Passo ${idx + 1}: ${step}`),
      `Contacto & Parcerias: ${name} está pronto para dar os próximos passos rumo ao sucesso.`,
    ],
    callout: {
      label: 'Chamada para Ação',
      text: `Junte-se à jornada da ${name}. Estamos disponíveis para reuniões comerciais, parcerias e investimento.`,
    },
    layoutType: 'conclusion',
  };

  return [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
}
