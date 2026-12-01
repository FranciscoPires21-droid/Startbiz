import { CompanyProfile } from '../types';

export interface AdSuggestion {
  id: number;
  title: string;
  category: string;
  format: string;
  aspectRatio: string;
  dimensions: string;
  recommendedChannel: string;
  strategy: string;
  imageComposition: {
    scene: string;
    lighting: string;
    focus: string;
    brandingPlacement: string;
  };
  copywriting: {
    headline: string;
    subheadline: string;
    bodyText: string;
    ctaButton: string;
    hashtags: string[];
  };
  imagePrompt: string; // Para quem quiser usar em gerador de imagem ou briefing para fotógrafo/designer
}

/**
 * Gera 5 sugestões de imagem para publicidade altamente persuasivas,
 * personalizadas de acordo com o nome, setor, produto e público da empresa.
 */
export function get5AdImageSuggestions(profile: CompanyProfile): AdSuggestion[] {
  const companyName = profile.name || 'A Tua Empresa';
  const area = profile.businessArea || 'Serviços';
  const product = profile.productService || 'Solução especializada e produtos de qualidade';
  const target = profile.targetAudience || 'Clientes e empresas que procuram excelência';
  const slogan = profile.brand.slogan || 'Qualidade, confiança e dedicação no que fazemos.';
  const location = profile.location || 'Portugal';

  return [
    {
      id: 1,
      title: 'Hero: O Problema Real vs. A Tua Solução',
      category: 'Conversão Direta & Identificação',
      format: 'Feed Quadrado (1:1)',
      aspectRatio: '1:1',
      dimensions: '1080 × 1080 px',
      recommendedChannel: 'Instagram Feed, Facebook Ads & Meta Carousel',
      strategy: 'Foca no contraste entre o incómodo que o cliente vive diariamente e a sensação de alívio e satisfação proporcionada pela tua empresa.',
      imageComposition: {
        scene: `Fotografia profissional em plano médio destacando uma pessoa do público-alvo (${target}) a interagir alegremente com ${product}, num espaço acolhedor e moderno em ${location}.`,
        lighting: 'Luz natural suave de janela com reflexos dourados cálidos, transmitindo clareza e bem-estar.',
        focus: 'Foco nítido no produto/serviço e na expressão confiante do cliente, com fundo suavemente desfocado.',
        brandingPlacement: 'Logótipo da empresa no canto superior esquerdo e selo com as cores da marca no terço inferior.',
      },
      copywriting: {
        headline: `Cansado de complicações? Descobre o ${companyName}.`,
        subheadline: `A forma mais simples e confiável de desfrutar de ${product}.`,
        bodyText: `Criado a pensar em quem valoriza qualidade e atendimento de excelência. Simplifica o teu dia a dia com a garantia e o profissionalismo de ${companyName}.`,
        ctaButton: 'Saber Mais & Reservar',
        hashtags: [`#${companyName.replace(/\s+/g, '')}`, `#${area}`, '#QualidadeSuperior', '#Portugal'],
      },
      imagePrompt: `Professional commercial photograph, close-medium shot of ${product} being enjoyed by ${target}, modern clean environment in ${location}, soft natural morning light, pristine aesthetic, editorial magazine quality, warm and trustworthy atmosphere, 8k resolution.`,
    },
    {
      id: 2,
      title: 'Story & Reel: Experiência Imersiva em Movimento',
      category: 'Storytelling & Engajamento',
      format: 'Story / Reel Vertical (9:16)',
      aspectRatio: '9:16',
      dimensions: '1080 × 1920 px',
      recommendedChannel: 'Instagram Stories, TikTok Ads & YouTube Shorts',
      strategy: 'Formato vertical total de ecrã inteiro com grande dinamismo visual. Cria sensação de bastidores autênticos e processo artesanal/técnico.',
      imageComposition: {
        scene: `Enquadramento vertical imersivo em primeiro plano (close-up) das mãos de um especialista a preparar ou a entregar ${product} com detalhe milimétrico.`,
        lighting: 'Iluminação de estúdio direcional cinematográfica, destacando texturas reais, frescura e materiais nobres.',
        focus: 'Ponto focal centralizado no detalhe e acabamento, reservando as áreas superior e inferior para elementos de texto.',
        brandingPlacement: 'Pílula com slogan da marca flutuante no terço superior e botão de ação no terço inferior.',
      },
      copywriting: {
        headline: `Vê como fazemos a diferença em cada detalhe.`,
        subheadline: `Dedicado a ${target}.`,
        bodyText: `No ${companyName}, cada detalhe conta. Sente a diferença desde o primeiro contacto e comprova porque somos a escolha de referência em ${location}.`,
        ctaButton: 'Arrasta para Cima / Ver Oferta',
        hashtags: ['#Bastidores', `#${companyName.replace(/\s+/g, '')}`, '#Artesanal', '#Excelência'],
      },
      imagePrompt: `Cinematic vertical 9:16 photography, hyper-realistic close-up action shot of handcrafted ${product} by ${companyName}, steam or rich texture, dramatic rim lighting, vibrant depth of field, modern sleek composition, ultra-detailed 4k.`,
    },
    {
      id: 3,
      title: 'Banner Display: Autoridade & Proposta Única de Valor',
      category: 'Reconhecimento & Campanhas Web',
      format: 'Banner Panorâmico (16:9)',
      aspectRatio: '16:9',
      dimensions: '1200 × 675 px / 1920 × 1080 px',
      recommendedChannel: 'Google Display Network, LinkedIn Ads, Cabeçalho de Site & Newsletter',
      strategy: 'Comunicação direta da proposta única de valor. Excelente para gerar autoridade imediata e reconhecimento de marca em público B2B ou clientes exigentes.',
      imageComposition: {
        scene: `Composição balanceada com espaço negativo à esquerda para tipografia nítida e fotografia panorâmica do espaço ou solução de ${companyName} à direita.`,
        lighting: 'Iluminação ampla e profissional, sem sombras duras, transmitindo rigor, solidez e prestígio.',
        focus: 'Logótipo bem dimensionado e fotografia corporativa limpa da equipa ou do produto em ação.',
        brandingPlacement: 'Faixa com a cor primária da marca na base e emblema de garantia de satisfação.',
      },
      copywriting: {
        headline: `${companyName}: A Solução Certa para ${target}.`,
        subheadline: slogan,
        bodyText: `Elevamos o padrão em ${area}. Soluções pensadas para responder exatamente às tuas necessidades, com acompanhamento dedicado.`,
        ctaButton: 'Solicitar Proposta Gratuita',
        hashtags: ['#B2B', '#Profissionalismo', '#Liderança', `#${area}`],
      },
      imagePrompt: `Clean modern wide 16:9 banner photography, minimalist architectural workspace or retail boutique showcasing ${product}, elegant neutral tones with brand accent highlights, high end commercial photography, copy space on the left.`,
    },
    {
      id: 4,
      title: 'Prova Social: Confiança & Avaliação 5 Estrelas',
      category: 'Credibilidade & Quebra de Objeções',
      format: 'Post Retrato (4:5)',
      aspectRatio: '4:5',
      dimensions: '1080 × 1350 px',
      recommendedChannel: 'Instagram Feed, Facebook & Pinterest',
      strategy: 'A prova social reduz em 70% a hesitação de compra. Mostra um cliente satisfeito com as 5 estrelas em destaque e uma citação genuína.',
      imageComposition: {
        scene: `Retrato autêntico e sorridente de um cliente real ou profissional em contexto de utilização de ${product}, com um cartão de avaliação elegante sobreposto.`,
        lighting: 'Luz difusa e acolhedora, transmitindo autenticidade e empatia sem parecer fotografia de stock artificial.',
        focus: 'Olhar do cliente e o produto visível em segundo plano harmonioso.',
        brandingPlacement: 'Classificação com 5 estrelas douradas e o carimbo de cliente verificado na base.',
      },
      copywriting: {
        headline: `"A melhor decisão que tomei este ano foi escolher o ${companyName}!"`,
        subheadline: `Avaliado com 5.0 estrelas por quem mais importa.`,
        bodyText: `"O atendimento foi impecável e a qualidade de ${product} superou todas as expectativas. Recomendo a 100% a qualquer pessoa ou empresa em ${location}."`,
        ctaButton: 'Ver Todos os Testemunhos',
        hashtags: ['#OpiniãoDeCliente', '#CincoEstrelas', '#ClientesSatisfeitos', '#Confiança'],
      },
      imagePrompt: `Warm natural portrait of a happy authentic customer smiling, holding or using ${product}, bright contemporary ambient background, genuine emotion, 5-star customer review aesthetic, crisp focus, soft natural depth.`,
    },
    {
      id: 5,
      title: 'Campanha de Oferta / Convite Exclusivo de Lançamento',
      category: 'Urgência & Ativação de Vendas',
      format: 'Feed Promocional (1:1)',
      aspectRatio: '1:1',
      dimensions: '1080 × 1080 px',
      recommendedChannel: 'Instagram Ads, Grupos de WhatsApp, E-mail Marketing & Flyers Digitais',
      strategy: 'Cria incentivo imediato à ação com uma oferta especial de boas-vindas, pack de lançamento ou diagnóstico inicial sem compromisso.',
      imageComposition: {
        scene: `Imagem de estúdio limpa com o produto principal em primeiro plano, ladeado por um selo de oferta exclusivo com as cores de contraste da marca.`,
        lighting: 'Luz nítida de produto comercial com reflexos elegantes na superfície.',
        focus: 'Alta nitidez no pacote promocional com badge gráfico de "Oferta Exclusiva de Abertura".',
        brandingPlacement: 'Badge com a cor de destaque (accent) e cronómetro/data de validade visual.',
      },
      copywriting: {
        headline: `Oferta Especial: Experimenta o ${companyName} com Vantagem Única.`,
        subheadline: `Válido para os primeiros clientes deste mês em ${location}.`,
        bodyText: `Estamos a celebrar uma nova etapa! Garante hoje as tuas condições exclusivas em ${product}. Vagas e disponibilidade limitadas.`,
        ctaButton: 'Reivindicar Oferta Agora',
        hashtags: ['#OfertaEspecial', '#Lançamento', '#Oportunidade', '#PromoçãoExclusiva'],
      },
      imagePrompt: `Commercial studio product launch showcase of ${product}, dramatic spotlight, celebratory elegant atmosphere, clean podium, bold vibrant branding accents, luxury marketing advertisement style.`,
    },
  ];
}
