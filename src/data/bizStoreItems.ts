import { BizStoreItem } from '../types';

export const BIZ_STORE_ITEMS: BizStoreItem[] = [
  // ======================================================
  // 1. PACOTES DE DICAS DE NEGÓCIOS
  // ======================================================
  {
    id: 'pack-primeiros-clientes',
    category: 'tips_pack',
    title: 'Pacote Primeiros 30 Clientes',
    subtitle: 'Estratégias rápidas de atração sem gastar fortunas',
    description:
      '5 táticas práticas testadas para transformar conhecidos, redes sociais e parcerias locais nos teus primeiros 30 clientes pagos.',
    price: 35,
    iconName: 'Users',
    accentColor: '#10B981',
    badge: 'Pacote de Dicas · 5 Guias',
    tipsContent: [
      {
        title: '1. Regra da Lista dos 20 Contactos',
        detail:
          'Escreve 20 pessoas que já confiam em ti e envia uma mensagem curta a mostrar o problema que resolves — não peças logo compra, pede opinião e recomendação.',
      },
      {
        title: '2. Oferta Fundador Limitada',
        detail:
          'Oferece um bónus extra (ex.: entrega grátis ou acompanhamento) apenas aos 10 primeiros clientes para criar urgência real sem baixar o teu preço base.',
      },
      {
        title: '3. Prova Social em 48 Horas',
        detail:
          'Assim que entregares o primeiro serviço ou produto, pede uma frase curta de feedback com foto para colocar logo na tua marca e website.',
      },
      {
        title: '4. Parceria Cruzada Local',
        detail:
          'Alia-te a 1 negócio complementar que já tenha o teu público (ex.: ginásio + snacks saudáveis) e troca cupões de boas-vindas.',
      },
      {
        title: '5. Seguimento Educado (Follow-up)',
        detail:
          'Quem perguntou preço e não respondeu ainda tem interesse: envia 1 lembrete simpático 3 dias depois a perguntar se restou alguma dúvida.',
      },
    ],
  },
  {
    id: 'pack-lucro-precos',
    category: 'tips_pack',
    title: 'Pacote Lucro & Preços Inteligentes',
    subtitle: 'Como cobrar o valor justo e proteger a tua margem',
    description:
      'Métodos práticos de precificação em 3 níveis, redução de custos invisíveis e aumento do valor médio por venda.',
    price: 50,
    iconName: 'DollarSign',
    accentColor: '#F59E0B',
    badge: 'Pacote de Dicas · 4 Guias',
    tipsContent: [
      {
        title: '1. Tabela em 3 Opções (Bom / Melhor / VIP)',
        detail:
          'Quando mostras apenas 1 preço, o cliente compara contigo ou com o concorrente. Com 3 pacotes, a maioria escolhe a opção do meio com margem mais saudável.',
      },
      {
        title: '2. Nunca Esquecer Custos Invisíveis',
        detail:
          'Inclui sempre embalagem, tempo de preparação, comissões de pagamento e desgaste de equipamento antes de calcular o lucro unitário.',
      },
      {
        title: '3. Pacotes Combinados (Bundles)',
        detail:
          'Agrupa 2 ou 3 produtos complementares num conjunto único: o cliente poupa face à compra avulso e tu dobras a faturação por pedido.',
      },
      {
        title: '4. Bónus em Vez de Desconto',
        detail:
          'Dar 20% de desconto corta diretamente no lucro. Em vez disso, oferece um extra de baixo custo para ti e alto valor percebido para o cliente.',
      },
    ],
  },
  {
    id: 'pack-marketing-conteudo',
    category: 'tips_pack',
    title: 'Pacote Conteúdo & Redes Sociais',
    subtitle: 'Ideias semanais para captar atenção em 15 minutos',
    description:
      'Calendário de formatos curtos, ganchos de abertura e estrutura de publicações para Instagram, TikTok e WhatsApp.',
    price: 65,
    iconName: 'Megaphone',
    accentColor: '#EC4899',
    badge: 'Pacote de Dicas · 5 Guias',
    tipsContent: [
      {
        title: '1. Gancho nos Primeiros 3 Segundos',
        detail:
          'Começa vídeos ou legendas com uma dor clara («Estás a perder dinheiro com isto...») ou uma curiosidade direta em vez de dizer apenas «Olá pessoal».',
      },
      {
        title: '2. Bastidores Reais Vendem Mais',
        detail:
          'Mostra como preparas encomendas, escolhes materiais ou testas novidades. As pessoas compram a quem conhecem e confiam.',
      },
      {
        title: '3. Regra 70 / 20 / 10',
        detail:
          '70% do conteúdo educa ou entretém, 20% mostra resultados de clientes reais e 10% faz chamada direta à compra.',
      },
      {
        title: '4. Uma Chamada à Ação por Post',
        detail:
          'Termina sempre com 1 ação simples: «Envia DM com a palavra QUERO» ou «Clica no link para reservar».',
      },
      {
        title: '5. Reaproveita o que Funcionou',
        detail:
          'Se uma publicação teve muitos comentários, grava a resposta a esse comentário como novo vídeo na semana seguinte.',
      },
    ],
  },

  // ======================================================
  // 2. IDENTIDADES PERFEITAS DE INSPIRAÇÃO
  // ======================================================
  {
    id: 'brand-aurora-eco',
    category: 'brand_identity',
    title: 'Identidade Aurora Verde',
    subtitle: 'Fresca, sustentável e próxima da natureza',
    description:
      'Combinação equilibrada para marcas ecológicas, alimentação saudável, cosmética natural ou lojas conscientes.',
    price: 40,
    iconName: 'Leaf',
    accentColor: '#1B5E20',
    badge: 'Identidade Completa',
    brandPreset: {
      brandNameSuggestion: 'Aurora Verde',
      slogan: 'Escolhas naturais para o teu dia a dia.',
      colors: 'natureza',
      style: 'Moderno',
      logoIcon: 'Leaf',
      businessArea: 'Loja',
      voiceTone: 'Transparente, acolhedor e comprometido com impacto positivo.',
    },
  },
  {
    id: 'brand-volt-studio',
    category: 'brand_identity',
    title: 'Identidade Volt Digital',
    subtitle: 'Tecnológica, ágil e orientada ao futuro',
    description:
      'Estética limpa de alto contraste em turquesa e marinho, perfeita para software, agências digitais ou educação online.',
    price: 45,
    iconName: 'Zap',
    accentColor: '#0891B2',
    badge: 'Identidade Completa',
    brandPreset: {
      brandNameSuggestion: 'Volt Studio',
      slogan: 'Ideias rápidas transformadas em resultados reais.',
      colors: 'turquesa-marinho',
      style: 'Moderno',
      logoIcon: 'Zap',
      businessArea: 'Tecnologia',
      voiceTone: 'Direto, confiante, claro e focado em velocidade com rigor.',
    },
  },
  {
    id: 'brand-atelier-nobre',
    category: 'brand_identity',
    title: 'Identidade Atelier Nobre',
    subtitle: 'Prestígio clássico em dourado e preto',
    description:
      'Identidade sofisticada pensada para marcas premium, consultoria executiva, estética ou produtos artesanais de assinatura.',
    price: 50,
    iconName: 'Crown',
    accentColor: '#D97706',
    badge: 'Identidade Premium',
    brandPreset: {
      brandNameSuggestion: 'Atelier Nobre',
      slogan: 'Excelência pensada ao último detalhe.',
      colors: 'dourado-preto',
      style: 'Elegante',
      logoIcon: 'Crown',
      businessArea: 'Beleza',
      voiceTone: 'Cortês, refinado, atento ao pormenor e inspirador de confiança.',
    },
  },
  {
    id: 'brand-brasa-viva',
    category: 'brand_identity',
    title: 'Identidade Energia & Sabor',
    subtitle: 'Vibrante, divertida e impossível de ignorar',
    description:
      'Paleta quente e estilo descontraído ideal para restauração, eventos, desporto jovem ou projetos Business Kids criativos.',
    price: 55,
    iconName: 'Flame',
    accentColor: '#DC2626',
    badge: 'Identidade Criativa',
    brandPreset: {
      brandNameSuggestion: 'Brasa Viva',
      slogan: 'Energia boa em cada momento.',
      colors: 'quente',
      style: 'Divertido',
      logoIcon: 'Flame',
      businessArea: 'Restaurante',
      voiceTone: 'Alegre, entusiasta, próximo e cheio de energia positiva.',
    },
  },

  // ======================================================
  // 3. KITS & RECURSOS EXTRAS
  // ======================================================
  {
    id: 'kit-whatsapp-vendas',
    category: 'business_kit',
    title: 'Kit Scripts de Venda WhatsApp',
    subtitle: 'Modelos prontos para responder a clientes sem hesitar',
    description:
      'Mensagens prontas para primeiro contacto, envio de orçamento, confirmação de encomenda e pedido de recomendação.',
    price: 30,
    iconName: 'MessageSquare',
    accentColor: '#059669',
    badge: 'Kit Prático · 4 Scripts',
    kitHighlights: [
      'Boas-vindas imediata: «Olá [Nome]! Obrigado pelo contacto na [Empresa]. Como posso ajudar hoje?»',
      'Apresentação de valor: «Este pack inclui [Benefício 1] + [Benefício 2] por [Preço]€ com entrega em [Prazo].»',
      'Recuperação amigável: «Olá [Nome], passei para saber se ficaste com alguma dúvida sobre a proposta de ontem!»',
      'Pós-venda VIP: «Tudo certo com o teu pedido? Se gostaste, partilha connosco uma foto ou opinião!»',
    ],
  },
  {
    id: 'kit-slogans-magneticos',
    category: 'business_kit',
    title: 'Kit Fórmulas de Slogans',
    subtitle: '8 estruturas simples para criar frases memoráveis',
    description:
      'Preenche os espaços com o teu negócio e gera slogans curtos para cartão de visita, Instagram e website.',
    price: 40,
    iconName: 'Sparkles',
    accentColor: '#7C3AED',
    badge: 'Kit Criativo · 8 Fórmulas',
    kitHighlights: [
      '[Produto] simples para [Público]. — Ex.: Contabilidade simples para criadores.',
      'Mais [Benefício], menos [Problema]. — Ex.: Mais sabor, menos espera.',
      'Feito para quem valoriza [Valor]. — Ex.: Feito para quem valoriza o tempo.',
      'A tua energia diária em [Área]. — Ex.: A tua energia diária em cada treino.',
      'Transformamos [Matéria] em [Resultado]. — Ex.: Transformamos ideias em marcas reais.',
    ],
  },
  {
    id: 'kit-checklist-lancamento',
    category: 'business_kit',
    title: 'Checklist Mestre de Lançamento',
    subtitle: 'Tudo o que deves validar antes de abrir portas',
    description:
      'Lista de verificação de última hora para preços, stock mínimo, atendimento ao cliente e primeiro dia de vendas.',
    price: 45,
    iconName: 'CheckCircle2',
    accentColor: '#0284C7',
    badge: 'Kit Operacional · 6 Passos',
    kitHighlights: [
      'Testar o fluxo completo de compra ou reserva como se fosses um cliente novo.',
      'Confirmar stock mínimo de segurança para pelo menos 10 pedidos seguidos.',
      'Preparar resposta rápida com preço, prazo de entrega e forma de pagamento.',
      'Ter foto limpa do produto/serviço e logótipo legível no perfil principal.',
      'Definir meta realista para a 1ª semana e agendar revisão financeira no domingo.',
    ],
  },
];
