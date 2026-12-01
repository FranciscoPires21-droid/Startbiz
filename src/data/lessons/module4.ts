import { BusinessKidsLesson } from '../../types';

export const MODULE_4_LESSONS: BusinessKidsLesson[] = [
  {
    id: 10,
    moduleId: 4,
    moduleTitle: 'Módulo 4 — Gerir uma empresa',
    title: 'Marketing e publicidade',
    objective: 'Compreender o que é marketing, distinguir marketing de publicidade e divulgar uma empresa com honestidade.',
    intro:
      'Podes ter o melhor produto da escola, mas se ninguém souber que ele existe, não vais vender! Hoje aprendes como dar a conhecer o teu negócio.',
    kidsFunExample:
      'Ter os melhores bolinhos do mundo escondidos debaixo da cama é como usar uma capa da invisibilidade nos negócios! Um cartaz divertido com "Bolinhos Crocantes da Clara — 1€ no Recreio!" faz todos correrem até à tua mesa!',
    iconName: 'Megaphone',
    illustrationCaption: 'Estratégia para compreender o público + comunicação criativa em cartazes, vídeos ou redes sociais.',
    learningGoals: [
      'Distinguir o conceito amplo de marketing da publicidade',
      'Identificar canais eficazes para divulgar produtos e serviços',
      'Praticar comunicação clara, verdadeira e adequada ao público',
    ],
    mascotTip:
      'A melhor publicidade nunca exagera nem mente: mostra com entusiasmo como o produto ajuda mesmo o cliente!',
    mascotSuccessMsg:
      'Brilhante! Já sabes planear divulgação verdadeira e atrativa para o teu público-alvo.',
    explanationIntro:
      'Muitas pessoas pensam que "marketing" é só fazer um anúncio na televisão. Na verdade, fazer um anúncio é apenas uma parte! Vamos descobrir o mapa completo.',
    explanationSections: [
      {
        id: 'a10-s1',
        heading: '1. Marketing vs. Publicidade',
        body: [
          'Marketing é o conjunto completo de estratégias usadas para compreender o cliente, preparar a oferta certa, definir preços e promover o produto ou serviço.',
          'A publicidade é uma das ferramentas do marketing: é a forma direta de comunicar e divulgar um produto através de cartazes, vídeos curtos, redes sociais, folhetos ou rádio.',
        ],
        glossaryTerms: [
          {
            term: 'Marketing',
            meaning: 'Conjunto de estratégias para entender os clientes, criar ofertas adequadas e dar a conhecer a empresa.',
          },
          {
            term: 'Publicidade',
            meaning: 'Comunicação feita para divulgar um produto, serviço ou marca (ex.: cartaz, vídeo, anúncio).',
          },
        ],
        realWorldExample: {
          title: 'Vídeo curto nas redes sociais',
          story:
            'Uma pequena loja de material escolar grava um vídeo de 20 segundos a mostrar como o novo estojo arruma lápis, tesoura e régua sem ocupar espaço, e publica-o nas redes sociais onde famílias e jovens o veem.',
        },
        memorizeHighlight:
          'Marketing é toda a estratégia para ligar empresa e cliente; Publicidade é a divulgação direta da mensagem.',
      },
      {
        id: 'a10-s2',
        heading: '2. Regras de uma boa comunicação',
        body: [
          'Uma boa divulgação tem de ser clara (explica em poucos segundos o que faz o produto), verdadeira (nunca promete o que o produto não faz) e adequada ao público-alvo.',
          'Se o teu público são colegas e pais da escola, um cartaz legível no mural autorizado ou uma demonstração ao vivo funciona muito melhor do que um anúncio num jornal que ninguém lê.',
        ],
        realWorldExample: {
          title: 'Cartaz simples no mural da escola',
          story:
            'Em vez de imprimir 10 parágrafos em letras pequenas, a equipa cria um cartaz com imagem grande, 1 frase clara sobre o jogo educativo, o preço visível e onde encomendar.',
        },
        memorizeHighlight:
          'Comunicação eficaz = Clara + Verdadeira + No sítio onde está o teu público.',
      },
    ],
    finalSummary:
      'Marketing envolve compreender clientes e promover a oferta; publicidade é o ato de divulgar em canais como cartazes, vídeos e redes sociais com clareza e verdade.',
    notebook: {
      summaryPoints: [
        'Marketing é o conjunto de estratégias utilizadas para compreender os clientes e promover uma oferta.',
        'A publicidade é uma forma de comunicar e divulgar produtos.',
        'As redes sociais, os cartazes e os vídeos são ferramentas de divulgação.',
        'A comunicação deve ser clara, verdadeira e adequada ao público.',
      ],
      definitions: [
        {
          term: 'Marketing',
          definition: 'Estratégia global para estudar clientes, preparar ofertas e promover uma empresa.',
        },
        {
          term: 'Publicidade',
          definition: 'Mensagens visuais, sonoras ou escritas usadas para divulgar produtos ou serviços.',
        },
      ],
      keyTakeaways: [
        'A publicidade faz parte do marketing, mas o marketing é mais amplo.',
        'Prometer coisas falsas prejudica a reputação da marca.',
      ],
      openQuestions: [
        'O que é marketing?',
        'Qual é a diferença entre marketing e publicidade?',
        'Indica três formas de divulgar uma empresa.',
      ],
      tables: [
        {
          title: 'Tabela para o Caderno: Marketing vs. Publicidade',
          caption: 'Copia para distinguires facilmente estes dois conceitos:',
          headers: ['Conceito', 'O que faz na empresa?', 'Exemplos práticos'],
          rows: [
            ['Marketing', 'Estuda o cliente, preço, oferta e divulgação', 'Escolher o público, definir preço e planear campanhas'],
            ['Publicidade', 'Comunica e mostra o produto ao público', 'Cartazes na escola, vídeos curtos, redes sociais'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Regras da Boa Comunicação',
          subtitle: 'Copia os 3 pilares para o teu caderno:',
          kind: 'branches',
          nodes: [
            { label: '1. Clara', sublabel: 'Percebe-se em 5 segundos', highlight: true },
            { label: '2. Verdadeira', sublabel: 'Nunca promete o que não faz' },
            { label: '3. No sítio certo', sublabel: 'Onde o público vê mesmo' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'Cadernos ColorUp',
        sector: 'Papelaria Criativa',
        story:
          'Fez um vídeo curto a mostrar um caderno a cair em água sem estragar a capa impermeável, colocou cartazes coloridos na escola e explicou o preço com transparência.',
        metrics: [
          { label: 'Canais usados', value: 'Vídeo curto + Cartazes + Redes sociais' },
          { label: 'Mensagem chave', value: 'Demonstração real sem exageros' },
          { label: 'Público alcançado', value: 'Estudantes e pais' },
        ],
        lessonLearned: 'Mostrar o produto a funcionar vale mais do que mil palavras exageradas.',
      },
    ],
    exercises: [
      {
        id: 'a10-ex1',
        title: 'Escolhe a divulgação certa',
        scenario:
          'A equipa lançou um jogo de cartas educativo de Ciências para crianças dos 8 aos 12 anos.',
        question: 'Qual é a campanha de publicidade mais clara, verdadeira e adequada?',
        choices: [
          {
            key: 'A',
            text: 'Um vídeo divertido de 30 segundos com crianças reais a jogar uma ronda e um cartaz simples com as regras e o preço.',
            isCorrect: true,
            feedback: 'Correto! É verdadeiro, visual, rápido de perceber e fala exatamente com o público certo.',
          },
          {
            key: 'B',
            text: 'Escrever um texto gigante de 5 páginas sem imagens nem explicação de como se joga.',
            isCorrect: false,
            feedback: 'Textos longos e confusos não prendem a atenção nem são claros.',
          },
          {
            key: 'C',
            text: 'Dizer no cartaz que o jogo faz os trabalhos de casa sozinho por magia.',
            isCorrect: false,
            feedback: 'Mentir na publicidade engana o cliente e arruína a confiança.',
          },
          {
            key: 'D',
            text: 'Não contar a ninguém para ser um segredo.',
            isCorrect: false,
            feedback: 'Sem divulgação, os clientes não descobrem o jogo.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a10-q1',
        kind: 'definition',
        question: 'O que é marketing?',
        options: [
          { key: 'A', text: 'Apenas colar um papel num poste sem planear.' },
          { key: 'B', text: 'O conjunto de estratégias para compreender os clientes e promover uma oferta.' },
          { key: 'C', text: 'Guardar dinheiro num cofre sem contar a ninguém.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Certo! Marketing engloba compreender o cliente, estruturar a oferta e promovê-la.',
        explanationWrong: 'A resposta correta é B: marketing é o conjunto completo de estratégias para conhecer os clientes e promover o negócio.',
      },
      {
        id: 'a10-q2',
        kind: 'comprehension',
        question: 'A publicidade e o marketing são exatamente a mesma coisa?',
        options: [
          { key: 'A', text: 'Sim, são palavras iguais.' },
          { key: 'B', text: 'Não: o marketing é a estratégia completa e a publicidade é uma das ferramentas de divulgação.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Exato! A publicidade faz parte da estratégia maior de marketing.',
        explanationWrong: 'A opção B está certa: a publicidade (anúncios, cartazes, vídeos) é uma ferramenta dentro do marketing.',
      },
      {
        id: 'a10-q3',
        kind: 'application',
        question: 'Quais destas são ferramentas válidas de publicidade?',
        options: [
          { key: 'A', text: 'Redes sociais, cartazes coloridos e vídeos de apresentação.' },
          { key: 'B', text: 'Apagar as luzes da loja e esconder os produtos.' },
          { key: 'C', text: 'Nunca dizer o preço a ninguém.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Cartazes, vídeos e redes sociais ajudam a mostrar os produtos ao público.',
        explanationWrong: 'A opção A apresenta ferramentas reais de divulgação para chegar ao teu público.',
      },
      {
        id: 'a10-q4',
        kind: 'comprehension',
        question: 'Como deve ser sempre a comunicação publicitária de uma empresa?',
        options: [
          { key: 'A', text: 'Cheia de exageros falsos para vender depressa.' },
          { key: 'B', text: 'Clara, verdadeira e adequada ao público-alvo.' },
          { key: 'C', text: 'Escrita com letras tão pequenas que ninguém consegue ler.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Correto! Clareza, verdade e adaptação ao público criam confiança duradoura.',
        explanationWrong: 'A comunicação deve ser sempre clara, verdadeira e pensada para o público-alvo (opção B).',
      },
    ],
  },
  {
    id: 11,
    moduleId: 4,
    moduleTitle: 'Módulo 4 — Gerir uma empresa',
    title: 'Como vender?',
    objective: 'Aprender o processo de venda baseado em ouvir o cliente, apresentar valor com honestidade e acompanhar depois da compra.',
    intro:
      'Muitos pensam que vender é convencer alguém a comprar o que não precisa. Errado! Vender bem é ajudar a pessoa certa a resolver o seu problema.',
    kidsFunExample:
      'Se o teu amigo diz "Tenho os lápis todos soltos na mochila!", vender bem NÃO é impingir-lhe umas pantufas de dinossauro — é mostrar-lhe o teu estojo super-organizado e explicar como evita pontas partidas!',
    iconName: 'ShoppingBag',
    illustrationCaption: 'Ouvir primeiro, explicar benefícios reais e manter a relação após o pagamento.',
    learningGoals: [
      'Definir vender como ajudar o cliente a perceber o valor da oferta',
      'Aplicar a escuta das necessidades antes de apresentar o produto',
      'Reconhecer o que nunca fazer numa venda e a importância do pós-venda',
    ],
    mascotTip:
      'Quem vende bem tem dois ouvidos e uma boca: ouve primeiro o que o cliente precisa antes de falar do produto!',
    mascotSuccessMsg:
      'Fantástico! Aprendeste a arte da venda honesta e útil.',
    explanationIntro:
      'Imagina que entras numa loja à procura de uma mochila resistente para caminhadas à chuva, e o vendedor só te tenta impingir um estojo de lápis rosa porque está em promoção. Ficas satisfeito? Claro que não.',
    explanationSections: [
      {
        id: 'a11-s1',
        heading: '1. Vender é mostrar valor com honestidade',
        body: [
          'Vender é apresentar um produto ou serviço de forma clara, ajudando o cliente a perceber como ele resolve a sua necessidade e vale o preço pedido.',
          'Uma boa venda começa sempre por perguntar e compreender o que o cliente procura. Só depois mostramos as características certas — com total honestidade, sem inventar qualidades que o produto não tem.',
        ],
        glossaryTerms: [
          {
            term: 'Valor percebido',
            meaning: 'Os benefícios reais que o cliente reconhece num produto ou serviço em troca do preço que paga.',
          },
          {
            term: 'Pós-venda',
            meaning: 'Acompanhamento feito depois de o cliente pagar, para confirmar que correu tudo bem ou ajudar se surgir dúvida.',
          },
        ],
        realWorldExample: {
          title: 'Vender a mochila resistente certa',
          story:
            'Quando alguém pede uma mochila para transportar livros pesados todos os dias, um bom vendedor destaca logo as alças acolchoadas, as costuras reforçadas e o tecido impermeável — mostrando o valor real para aquela necessidade.',
        },
        memorizeHighlight:
          'Nunca pressiones nem mintas para fechar uma venda. Compreende primeiro e apresenta os benefícios reais.',
      },
      {
        id: 'a11-s2',
        heading: '2. A venda não termina quando o cliente paga',
        body: [
          'Agradecer, explicar como cuidar do produto e estar disponível se o cliente precisar de ajuda depois da compra transforma um comprador pontual num cliente fiel.',
        ],
        realWorldExample: {
          title: 'Mensagem amigável após a entrega',
          story:
            'Dois dias depois de entregar uma lancheira personalizada, o jovem empreendedor envia uma breve mensagem a perguntar: "O fecho funcionou bem e gostaste da cor?". O cliente adorou o cuidado e recomendou a 3 amigos!',
        },
        memorizeHighlight:
          'Boa venda = Escuta ativa + Honestidade + Cuidado após o pagamento.',
      },
    ],
    finalSummary:
      'Vender é compreender o cliente, apresentar o valor da oferta com clareza e honestidade e continuar disponível mesmo depois do pagamento.',
    notebook: {
      summaryPoints: [
        'Vender é apresentar uma oferta e ajudar o cliente a perceber o seu valor.',
        'Uma boa venda começa por compreender as necessidades do cliente.',
        'A comunicação deve ser clara e honesta.',
        'Uma venda não termina necessariamente quando o cliente paga.',
      ],
      definitions: [
        {
          term: 'Venda',
          definition: 'Processo de ligar a necessidade do cliente à nossa oferta, mostrando o seu valor com honestidade.',
        },
        {
          term: 'Pós-venda',
          definition: 'Apoio e atenção ao cliente depois de a compra ser concluída.',
        },
      ],
      keyTakeaways: [
        'Ouvir antes de falar permite recomendar exatamente o que o cliente precisa.',
        'Mentir ou pressionar afasta clientes para sempre.',
      ],
      openQuestions: [
        'O que significa vender?',
        'Porque devemos conhecer primeiro as necessidades dos clientes?',
        'O que não devemos fazer durante uma venda?',
      ],
      tables: [
        {
          title: 'Tabela para o Caderno: Boa Venda vs. Má Venda',
          caption: 'Copia para saberes sempre como agir com um cliente:',
          headers: ['Fazer (Boa Venda)', 'Evitar (Má Venda)'],
          rows: [
            ['Ouvir o que o cliente precisa primeiro', 'Falar sem parar sem fazer perguntas'],
            ['Mostrar benefícios reais com verdade', 'Mentir ou inventar qualidades falsas'],
            ['Acompanhar e perguntar se correu bem', 'Pressionar e esquecer depois de pagar'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Os 4 Passos da Venda Honesta',
          subtitle: 'Passa este caminho para o teu caderno:',
          kind: 'flow',
          nodes: [
            { label: '1. Ouvir', sublabel: 'Descobrir a necessidade' },
            { label: '2. Mostrar Valor', sublabel: 'Explicar como ajuda', highlight: true },
            { label: '3. Acordar', sublabel: 'Compra sem pressão' },
            { label: '4. Pós-venda', sublabel: 'Confirmar satisfação' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'AventuraPacks',
        sector: 'Mochilas e Viagem',
        story:
          'Os vendedores começam sempre com duas perguntas: "O que vais levar lá dentro?" e "Vais andar a pé ou de bicicleta?". Depois mostram o modelo mais adequado e dão um guia de lavagem.',
        metrics: [
          { label: 'Passo 1', value: 'Ouvir a necessidade do cliente' },
          { label: 'Passo 2', value: 'Explicar costuras e conforto com verdade' },
          { label: 'Passo 3', value: 'Entregar guia de cuidado pós-compra' },
        ],
        lessonLearned: 'Um vendedor consultivo ajuda o cliente a escolher bem, gerando zero arrependimento.',
      },
    ],
    exercises: [
      {
        id: 'a11-ex1',
        title: 'Atuação correta numa venda',
        scenario:
          'Um cliente pergunta se um caderno que estás a vender é à prova de água, mas sabes que a capa é apenas papel normal.',
        question: 'Como deves responder durante a venda?',
        choices: [
          {
            key: 'A',
            text: 'Dizer que sim só para vender mais rápido.',
            isCorrect: false,
            feedback: 'Mentir destrói a confiança assim que cair uma gota de água no caderno.',
          },
          {
            key: 'B',
            text: 'Ser honesto: explicar que a capa é de papel resistente, mas não é à prova de água, e sugerir uma bolsa protetora se precisar.',
            isCorrect: true,
            feedback: 'Excelente! Honestidade e ajuda genuína criam confiança imediata.',
          },
          {
            key: 'C',
            text: 'Fingir que não ouviste a pergunta.',
            isCorrect: false,
            feedback: 'Ignorar o cliente mostra falta de respeito.',
          },
          {
            key: 'D',
            text: 'Insistir para comprar 10 cadernos sem responder.',
            isCorrect: false,
            feedback: 'Pressionar afasta o comprador.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a11-q1',
        kind: 'definition',
        question: 'O que significa vender bem?',
        options: [
          { key: 'A', text: 'Obrigar alguém a comprar algo de que não precisa.' },
          { key: 'B', text: 'Apresentar uma oferta e ajudar o cliente a perceber o seu valor real.' },
          { key: 'C', text: 'Esconder defeitos para despachar stock.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Certo! Vender bem é mostrar ao cliente como a nossa oferta resolve a sua necessidade.',
        explanationWrong: 'A opção correta é B: vender significa apresentar uma oferta clara e ajudar o cliente a perceber o seu valor.',
      },
      {
        id: 'a11-q2',
        kind: 'comprehension',
        question: 'Por onde deve começar uma boa venda?',
        options: [
          { key: 'A', text: 'Por ouvir e compreender as necessidades do cliente.' },
          { key: 'B', text: 'Por pedir logo o dinheiro antes de explicar o produto.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Exato! Só entendendo o que o cliente procura podemos apresentar a solução certa.',
        explanationWrong: 'A opção A é a certa: toda a boa venda começa por ouvir o cliente.',
      },
      {
        id: 'a11-q3',
        kind: 'comprehension',
        question: 'O que NÃO devemos fazer durante uma venda?',
        options: [
          { key: 'A', text: 'Responder às dúvidas com educação.' },
          { key: 'B', text: 'Explicar os benefícios com clareza.' },
          { key: 'C', text: 'Mentir sobre o produto ou pressionar o cliente.' },
        ],
        correctKey: 'C',
        explanationCorrect: 'Muito bem! Mentir ou pressionar quebra a confiança e impede futuras compras.',
        explanationWrong: 'A opção C indica exatamente o que nunca devemos fazer: mentir ou pressionar.',
      },
      {
        id: 'a11-q4',
        kind: 'application',
        question: 'A venda termina para sempre no segundo em que o cliente paga?',
        options: [
          { key: 'A', text: 'Não! O cuidado pós-venda ajuda a manter o cliente satisfeito e fiel.' },
          { key: 'B', text: 'Sim, depois de pagar nunca mais falamos com o cliente.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Excelente! Acompanhar após a compra garante que tudo correu bem e traz clientes de volta.',
        explanationWrong: 'A opção A está correta: o acompanhamento pós-venda transforma compradores em fãs da marca.',
      },
    ],
  },
  {
    id: 12,
    moduleId: 4,
    moduleTitle: 'Módulo 4 — Gerir uma empresa',
    title: 'Atendimento ao cliente',
    objective: 'Aprender a comunicar com simpatia, paciência e responsabilidade, incluindo como resolver reclamações.',
    intro:
      'Já foste tão bem atendido num sítio que ficaste com vontade de voltar lá? O atendimento ao cliente transforma compradores ocasionais em fãs da marca.',
    kidsFunExample:
      'Se compraste um gelado que caiu logo da bola porque o cone estava partido e o senhor da gelataria sorrir, pedir desculpa e te der um cone novinho com um extra de pepitas... nunca mais te esqueces daquela loja!',
    iconName: 'Heart',
    illustrationCaption: 'Simpatia, paciência e soluções justas para cada cliente — mesmo quando surge um problema.',
    learningGoals: [
      'Explicar o que é o atendimento ao cliente',
      'Praticar simpatia, paciência e responsabilidade no contacto diário',
      'Saber responder com justiça e calma a uma reclamação',
    ],
    mascotTip:
      'Quando um cliente reclama com respeito, está a dar-te a oportunidade de resolver o problema e ganhar um cliente para a vida!',
    mascotSuccessMsg:
      'Excelente! Sabes tratar clientes com respeito e transformar problemas em confiança.',
    explanationIntro:
      'Até as melhores empresas do mundo às vezes cometem um erro — uma encomenda atrasa-se ou um artigo chega riscado. O que distingue uma grande empresa é a forma como trata o cliente nessa hora.',
    explanationSections: [
      {
        id: 'a12-s1',
        heading: '1. Os pilares do bom atendimento',
        body: [
          'Atendimento ao cliente é toda a forma como a empresa comunica, recebe e ajuda os seus clientes antes, durante e depois da compra.',
          'Três atitudes nunca podem faltar: Simpatia (cumprimentar e sorrir), Paciência (explicar sem pressas mesmo perguntas repetidas) e Responsabilidade (assumir compromissos e cumprir).',
        ],
        glossaryTerms: [
          {
            term: 'Atendimento ao cliente',
            meaning: 'Cuidado, comunicação e apoio prestados aos clientes antes, durante e após a compra.',
          },
          {
            term: 'Fidelização',
            meaning: 'Quando um cliente fica tão satisfeito que escolhe voltar a comprar na mesma empresa e a recomenda.',
          },
        ],
        realWorldExample: {
          title: 'Produto recebido danificado',
          story:
            'Se um cliente recebe uma caneca partida pelo correio, a empresa nunca deve dizer "azar o teu". Deve ouvir a reclamação com calma, pedir desculpa e oferecer uma solução justa — como enviar uma nova sem custo extra.',
        },
        memorizeHighlight:
          'Um cliente satisfeito volta a comprar e traz novos clientes com ele.',
      },
      {
        id: 'a12-s2',
        heading: '2. Como responder a uma reclamação em 3 passos',
        body: [
          'Passo 1: Ouvir com atenção até ao fim sem interromper. — Passo 2: Analisar o que aconteceu e reconhecer o erro se houver falha nossa. — Passo 3: Apresentar uma solução justa e rápida.',
        ],
        realWorldExample: {
          title: 'Troca rápida de um porta-chaves riscado',
          story:
            'Um colega mostra que o porta-chaves comprado ontem tem um risco na pintura. O vendedor pede desculpa com calma, confirma o problema e entrega um porta-chaves novo impecável no intervalo seguinte.',
        },
        memorizeHighlight:
          'Ouvir + Analisar com justiça + Resolver com respeito.',
      },
    ],
    finalSummary:
      'O atendimento ao cliente exige simpatia, paciência e responsabilidade. Ouvir reclamações e encontrar soluções justas cria clientes satisfeitos que voltam.',
    notebook: {
      summaryPoints: [
        'O atendimento ao cliente é a forma como uma empresa comunica e ajuda os seus clientes.',
        'A simpatia, a paciência e a responsabilidade são fundamentais.',
        'As reclamações devem ser ouvidas e analisadas.',
        'Um cliente satisfeito poderá voltar a comprar.',
      ],
      definitions: [
        {
          term: 'Atendimento ao Cliente',
          definition: 'Forma como a empresa acolhe, informa e apoia as pessoas que compram ou procuram informações.',
        },
        {
          term: 'Reclamação',
          definition: 'Aviso feito por um cliente quando algo não correu bem com um produto ou serviço.',
        },
      ],
      keyTakeaways: [
        'Resolver bem uma reclamação fortalece a reputação da marca.',
        'Atender bem custa zero euros extra e faz toda a diferença.',
      ],
      openQuestions: [
        'O que é atendimento ao cliente?',
        'Como devemos responder a uma reclamação?',
        'Porque é tão importante a satisfação dos clientes?',
      ],
      tables: [
        {
          title: 'Tabela para o Caderno: Atitudes de Ouro no Atendimento',
          caption: 'Copia as 3 atitudes essenciais para atender bem:',
          headers: ['Atitude', 'Como mostrar na prática?', 'Efeito no cliente'],
          rows: [
            ['Simpatia', 'Cumprimentar, sorrir e agradecer', 'Sente-se bem-vindo'],
            ['Paciência', 'Explicar sem pressas as dúvidas', 'Sente confiança na escolha'],
            ['Responsabilidade', 'Cumprir prazos e corrigir falhas', 'Volta a comprar e recomenda'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Como Responder a uma Reclamação',
          subtitle: 'Copia os 3 passos para resolver problemas sem stress:',
          kind: 'flow',
          nodes: [
            { label: '1. Ouvir', sublabel: 'Deixar o cliente explicar sem interromper' },
            { label: '2. Analisar', sublabel: 'Perceber o que falhou com calma' },
            { label: '3. Resolver', sublabel: 'Oferecer solução justa (troca/apoio)', highlight: true },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'CanecaFeliz',
        sector: 'Presentes Personalizados',
        story:
          'Uma caneca chegou com a asa rachada. A equipa respondeu em 2 horas, pediu desculpa pelo transporte e enviou uma nova com um postal de agradecimento.',
        metrics: [
          { label: 'Atitude da equipa', value: 'Calma, empatia e rapidez' },
          { label: 'Solução aplicada', value: 'Troca gratuita imediata' },
          { label: 'Resultado', value: 'Cliente elogiou a loja aos amigos' },
        ],
        lessonLearned: 'Um problema bem resolvido cria mais confiança do que nunca errar.',
      },
    ],
    exercises: [
      {
        id: 'a12-ex1',
        title: 'Lidar com uma reclamação',
        scenario:
          'Um cliente comprou um pacote de 10 autocolantes personalizados da tua empresa, mas ao abrir em casa reparou que só vieram 8.',
        question: 'Qual é a resposta correta de atendimento ao cliente?',
        choices: [
          {
            key: 'A',
            text: 'Pedir desculpa pelo engano na contagem e entregar rapidamente os 2 autocolantes em falta (ou até 1 extra de cortesia).',
            isCorrect: true,
            feedback: 'Perfeito! Assumiste responsabilidade, ouviste o cliente e resolveste com justiça.',
          },
          {
            key: 'B',
            text: 'Dizer que ele deve ter perdido 2 pelo caminho e desligar a chamada.',
            isCorrect: false,
            feedback: 'Culpar o cliente sem analisar afasta-o para sempre.',
          },
          {
            key: 'C',
            text: 'Mandá-lo comprar outro pacote inteiro.',
            isCorrect: false,
            feedback: 'O cliente não deve pagar duas vezes por um erro da empresa.',
          },
          {
            key: 'D',
            text: 'Deixar a mensagem sem resposta durante um mês.',
            isCorrect: false,
            feedback: 'Ignorar reclamações mostra falta de responsabilidade.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a12-q1',
        kind: 'definition',
        question: 'O que é o atendimento ao cliente?',
        options: [
          { key: 'A', text: 'A forma como a empresa comunica, recebe e ajuda os seus clientes.' },
          { key: 'B', text: 'A lista secreta de preços do armazém.' },
          { key: 'C', text: 'A pintura da fachada do edifício.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! O atendimento engloba toda a comunicação e apoio prestados ao cliente.',
        explanationWrong: 'A opção correta é A: atendimento ao cliente é o modo como a empresa comunica e ajuda quem compra.',
      },
      {
        id: 'a12-q2',
        kind: 'comprehension',
        question: 'Quais destas atitudes são fundamentais num bom atendimento?',
        options: [
          { key: 'A', text: 'Pressa, mau humor e teimosia.' },
          { key: 'B', text: 'Simpatia, paciência e responsabilidade.' },
          { key: 'C', text: 'Silêncio total quando o cliente pergunta algo.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Muito bem! Simpatia, paciência e responsabilidade fazem o cliente sentir-se respeitado.',
        explanationWrong: 'A opção B reúne os 3 pilares do atendimento: simpatia, paciência e responsabilidade.',
      },
      {
        id: 'a12-q3',
        kind: 'application',
        question: 'Um cliente recebe uma caneca riscada e reclama com educação. O que deve fazer a empresa?',
        options: [
          { key: 'A', text: 'Bloquear o cliente para não ouvir mais nada.' },
          { key: 'B', text: 'Ouvir a reclamação, analisar e oferecer uma solução justa (como trocar).' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Exato! Ouvir, analisar e resolver com justiça demonstra responsabilidade.',
        explanationWrong: 'A opção B está certa: devemos ouvir a reclamação com calma e apresentar uma solução justa.',
      },
      {
        id: 'a12-q4',
        kind: 'comprehension',
        question: 'Porque é que a satisfação dos clientes é tão importante para o futuro da empresa?',
        options: [
          { key: 'A', text: 'Porque clientes satisfeitos voltam a comprar e recomendam a marca aos amigos.' },
          { key: 'B', text: 'Porque clientes felizes nunca mais aparecem.' },
          { key: 'C', text: 'Não tem nenhuma importância nas vendas.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Correto! Clientes felizes regressam e trazem novos clientes por recomendação.',
        explanationWrong: 'A opção A é a verdadeira: a satisfação fideliza os clientes e atrai novos compradores.',
      },
    ],
  },
  {
    id: 13,
    moduleId: 4,
    moduleTitle: 'Módulo 4 — Gerir uma empresa',
    title: 'Gestão financeira',
    objective: 'Aprender a controlar receitas, despesas, lucro, orçamento e poupança para manter a empresa saudável.',
    intro:
      'Uma empresa pode ter muitos clientes na porta e mesmo assim ficar sem dinheiro se gastar mais do que recebe! Vamos aprender a gerir as finanças com clareza.',
    kidsFunExample:
      'Imagina o "Banquete de Biscoitos Cósmicos": vendeste 20€ em biscoitos (Receita!), mas gastaste 25€ em pepitas de chocolate douradas e foguetes de cartão (Despesa!). Resultado: ficaste com −5€ — é preciso fazer contas antes!',
    iconName: 'TrendingUp',
    illustrationCaption: 'Receitas − Despesas = Lucro (quando é positivo). O orçamento ajuda a planear e poupar.',
    learningGoals: [
      'Distinguir claramente receitas, despesas e lucro',
      'Calcular o resultado financeiro de uma empresa',
      'Perceber o papel do orçamento e da poupança na estabilidade',
    ],
    mascotTip:
      'Anota cada euro que entra e cada euro que sai num caderno ou tabela. Quem controla os números decide melhor!',
    mascotSuccessMsg:
      'Espetacular! Dominas agora as contas essenciais que mantêm qualquer empresa segura.',
    explanationIntro:
      'Imagina o teu mealheiro: o que metes lá dentro são entradas; o que tiras para comprar coisas são saídas. Numa empresa acontece o mesmo, com nomes próprios fáceis de aprender.',
    explanationSections: [
      {
        id: 'a13-s1',
        heading: '1. Receitas, Despesas e Lucro',
        body: [
          'Receitas são todos os valores que entram na empresa (por exemplo, dinheiro pago pelos clientes nas vendas).',
          'Despesas são todos os valores gastos pela empresa para funcionar (materiais, renda, eletricidade, embalagens, transporte).',
          'O lucro é o resultado positivo quando as receitas são maiores do que as despesas: Lucro = Receitas − Despesas.',
        ],
        glossaryTerms: [
          {
            term: 'Receitas',
            meaning: 'Dinheiro que entra na empresa vindo das vendas e serviços prestados.',
          },
          {
            term: 'Despesas',
            meaning: 'Dinheiro que sai da empresa para pagar compras, materiais, contas e salários.',
          },
          {
            term: 'Lucro',
            meaning: 'Sobra positiva após descontar todas as despesas às receitas (Receitas > Despesas).',
          },
        ],
        realWorldExample: {
          title: 'As contas do mês: 500 € vs. 350 €',
          story:
            'Uma empresa recebe 500 € em vendas (receitas) e gasta 350 € em materiais e envios (despesas). Fazendo 500 € − 350 € = 150 € de lucro nesse mês!',
        },
        memorizeHighlight:
          'Receitas (entra) − Despesas (sai) = Resultado. Se positivo, é Lucro!',
      },
      {
        id: 'a13-s2',
        heading: '2. Orçamento e Poupança',
        body: [
          'Um orçamento é um plano feito antes de gastar, onde definimos quanto podemos gastar em cada área sem ultrapassar o que temos.',
          'Poupar uma parte do lucro num fundo de reserva protege a empresa em meses mais fracos ou permite investir em equipamentos melhores.',
        ],
        glossaryTerms: [
          {
            term: 'Orçamento',
            meaning: 'Plano antecipado que organiza quanto dinheiro prevemos receber e gastar num período.',
          },
        ],
        realWorldExample: {
          title: 'Reserva para comprar material em quantidade',
          story:
            'Ao guardar 50 € do lucro de cada mês durante três meses, a equipa juntou 150 € e conseguiu comprar cartolina e tintas em maior quantidade com desconto, aumentando o lucro futuro.',
        },
        memorizeHighlight:
          'Planear com orçamento + poupar parte do lucro = empresa estável.',
      },
    ],
    finalSummary:
      'Receitas são entradas, despesas são gastos, lucro é o saldo positivo restante. Um orçamento ajuda a controlar gastos e poupar para o futuro.',
    notebook: {
      summaryPoints: [
        'As receitas são os valores recebidos pela empresa.',
        'As despesas são os valores gastos pela empresa.',
        'O lucro é o resultado positivo depois de descontar os custos e despesas às receitas.',
        'Um orçamento ajuda a planear a utilização do dinheiro.',
        'Poupar e controlar os gastos é importante para a estabilidade financeira.',
      ],
      definitions: [
        {
          term: 'Receita',
          definition: 'Valor recebido pela empresa com as suas vendas.',
        },
        {
          term: 'Despesa',
          definition: 'Valor gasto pela empresa para produzir e funcionar.',
        },
        {
          term: 'Lucro',
          definition: 'Resultado positivo quando as receitas superam os custos e despesas.',
        },
        {
          term: 'Orçamento',
          definition: 'Plano para organizar receitas previstas e limites de despesas.',
        },
      ],
      keyTakeaways: [
        'Exemplo: 500 € receitas − 350 € despesas = 150 € de lucro.',
        'Controlar despesas evita ficar sem dinheiro mesmo vendendo bem.',
      ],
      openQuestions: [
        'O que são receitas?',
        'Qual é a diferença entre receitas e despesas?',
        'Uma empresa recebe 800 € e gasta 600 €. Qual é o resultado?',
      ],
      tables: [
        {
          title: 'Tabela Financeira para o Caderno',
          caption: 'Copia esta tabela modelo para controlares as tuas contas:',
          headers: ['Conceito', 'O dinheiro entra ou sai?', 'Exemplo (500 € vs. 350 €)'],
          rows: [
            ['Receitas', 'Entra na empresa (+)', '500 € das vendas do mês'],
            ['Despesas', 'Sai da empresa (−)', '350 € em materiais e envios'],
            ['Lucro', 'Sobra positiva no final (=)', '150 € (500 € − 350 €)'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Fórmula do Lucro e Reserva',
          subtitle: 'Passa este fluxo de contas para o teu caderno:',
          kind: 'flow',
          nodes: [
            { label: 'Receitas', sublabel: 'Dinheiro das vendas (+)' },
            { label: '− Despesas', sublabel: 'Gastos de materiais (−)' },
            { label: '= Lucro', sublabel: 'Saldo positivo restante', highlight: true },
            { label: 'Poupança', sublabel: 'Guardar parte para o futuro' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'SumoFresco Banca',
        sector: 'Alimentação Saudável',
        story:
          'Em abril vendeu 250 copos a 2 € cada (500 € de receitas). Gastou 220 € em fruta, 80 € em copos recicláveis e 50 € no espaço (350 € de despesas).',
        metrics: [
          { label: 'Receitas totais', value: '500 €' },
          { label: 'Despesas totais', value: '350 €' },
          { label: 'Lucro do mês', value: '150 € (500 − 350)' },
        ],
        lessonLearned: 'Separar 30 € do lucro para reserva garante fruta fresca para o mês seguinte.',
      },
    ],
    exercises: [
      {
        id: 'a13-ex1',
        title: 'Balanço rápido da semana',
        scenario:
          'A tua empresa recebeu 800 € nas vendas da feira e teve 600 € em despesas com materiais e transporte.',
        question: 'Qual foi o resultado financeiro final?',
        choices: [
          {
            key: 'A',
            text: '1.400 € de lucro',
            isCorrect: false,
            feedback: 'Não somamos despesas às receitas; temos de descontar os gastos!',
          },
          {
            key: 'B',
            text: '200 € de lucro',
            isCorrect: true,
            feedback: 'Muito bem! 800 € (receitas) − 600 € (despesas) = 200 € de lucro.',
          },
          {
            key: 'C',
            text: '200 € de prejuízo',
            isCorrect: false,
            feedback: 'Como as receitas (800 €) foram maiores que as despesas (600 €), o resultado é positivo (lucro).',
          },
          {
            key: 'D',
            text: '0 €',
            isCorrect: false,
            feedback: 'Verifica a subtração: 800 − 600 = 200.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a13-q1',
        kind: 'definition',
        question: 'Qual é a diferença entre receitas e despesas?',
        options: [
          { key: 'A', text: 'Despesas são dinheiro ganho nas vendas e receitas são multas.' },
          { key: 'B', text: 'Receitas são valores recebidos pela empresa; despesas são valores gastos.' },
          { key: 'C', text: 'São exatamente a mesma coisa.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Exato! Receitas entram na caixa; despesas saem para pagar materiais e contas.',
        explanationWrong: 'A opção correta é B: receitas são entradas de dinheiro; despesas são os gastos da empresa.',
      },
      {
        id: 'a13-q2',
        kind: 'application',
        question: 'Uma empresa recebe 800 € em vendas e gasta 600 € em despesas. Qual é o resultado final?',
        options: [
          { key: 'A', text: '200 € de lucro.' },
          { key: 'B', text: '1.400 € de lucro.' },
          { key: 'C', text: '200 € de prejuízo.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Perfeito! 800 € − 600 € = 200 € de lucro.',
        explanationWrong: 'A resposta certa é A: descontando as despesas às receitas, 800 € − 600 € = 200 € de lucro.',
      },
      {
        id: 'a13-q3',
        kind: 'definition',
        question: 'Para que serve fazer um orçamento numa empresa?',
        options: [
          { key: 'A', text: 'Para gastar sem olhar a limites.' },
          { key: 'B', text: 'Para planear antecipadamente como usar o dinheiro e controlar gastos.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Muito bem! O orçamento ajuda a planear gastos e evitar surpresas no fim do mês.',
        explanationWrong: 'A opção B está correta: um orçamento serve para planear e controlar a utilização do dinheiro.',
      },
      {
        id: 'a13-q4',
        kind: 'comprehension',
        question: 'Porque é importante poupar parte do lucro e controlar os gastos?',
        options: [
          { key: 'A', text: 'Para garantir estabilidade financeira e estar preparado para imprevistos.' },
          { key: 'B', text: 'Para nunca melhorar o produto.' },
          { key: 'C', text: 'Porque o lucro não serve para nada.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Excelente! Poupança e controlo dão segurança para a empresa crescer sem sustos.',
        explanationWrong: 'A opção A explica o essencial: poupar e controlar gastos dá estabilidade e protege contra imprevistos.',
      },
    ],
  },
  {
    id: 14,
    moduleId: 4,
    moduleTitle: 'Módulo 4 — Gerir uma empresa',
    title: 'Responsabilidade e sustentabilidade',
    objective: 'Aprender a gerir negócios honestos, respeitadores das pessoas e amigos do ambiente.',
    intro:
      'Ganhar dinheiro a estragar o planeta ou a tratar mal as pessoas não é sucesso — é problema! Hoje descobres como construir empresas de que possas sentir orgulho.',
    kidsFunExample:
      'A "Fábrica do Futuro Limpo" não embala um simples lápis dentro de 4 sacos de plástico! Usa papel reciclado, trata os colegas com respeito e desliga a luz quando sai da sala — o planeta agradece com um grande sorriso!',
    iconName: 'Leaf',
    illustrationCaption: 'Equilíbrio entre resultados económicos, respeito pelas pessoas e cuidado com o planeta.',
    learningGoals: [
      'Explicar o que significa sustentabilidade nos negócios',
      'Identificar ações práticas para reduzir desperdícios e proteger o ambiente',
      'Valorizar a honestidade e o respeito por clientes, trabalhadores e fornecedores',
    ],
    mascotTip:
      'Pensa sempre: "O meu negócio deixa o bairro e o planeta um bocadinho melhores?". Se a resposta for sim, estás a construir o futuro!',
    mascotSuccessMsg:
      'Incrível! Falta apenas a grande aula final para criares e apresentares a tua própria empresa!',
    explanationIntro:
      'Uma empresa não vive isolada numa bolha: usa água, energia, materiais e relaciona-se com clientes, colegas de trabalho e fornecedores. Cuidar de tudo isso chama-se responsabilidade.',
    explanationSections: [
      {
        id: 'a14-s1',
        heading: '1. Honestidade e respeito em toda a equipa',
        body: [
          'Uma empresa responsável age com honestidade: não engana clientes, paga de forma justa a trabalhadores e fornecedores e cumpre as leis.',
          'Sem ética e respeito, nenhuma empresa mantém uma boa reputação a longo prazo.',
        ],
        glossaryTerms: [
          {
            term: 'Fornecedores',
            meaning: 'Empresas ou pessoas que nos vendem materiais, ingredientes ou produtos para podermos trabalhar.',
          },
          {
            term: 'Sustentabilidade',
            meaning: 'Gerir um negócio equilibrando resultados económicos, bem-estar das pessoas (social) e proteção do planeta (ambiental).',
          },
        ],
        realWorldExample: {
          title: 'Embalagens recicláveis e menos desperdício',
          story:
            'Em vez de embrulhar um pequeno porta-chaves em 3 sacos de plástico descartável, uma empresa responsável usa papel reciclado ou caixinhas reutilizáveis e aproveita sobras de material.',
        },
        memorizeHighlight:
          'Sustentabilidade equilibra 3 pilares: Económico + Social + Ambiental.',
      },
    ],
    finalSummary:
      'Negócios responsáveis agem com honestidade, respeitam clientes, trabalhadores e fornecedores, reduzem desperdícios e equilibram economia, sociedade e ambiente.',
    notebook: {
      summaryPoints: [
        'Uma empresa deve agir com honestidade e responsabilidade.',
        'A sustentabilidade procura equilibrar os aspetos económicos, sociais e ambientais.',
        'Reduzir desperdícios ajuda a proteger o ambiente.',
        'As empresas devem respeitar os clientes, trabalhadores e fornecedores.',
      ],
      definitions: [
        {
          term: 'Sustentabilidade',
          definition: 'Equilíbrio entre saúde financeira, justiça social com as pessoas e proteção ambiental.',
        },
        {
          term: 'Responsabilidade Empresarial',
          definition: 'Agir com honestidade e cuidado pelo impacto das decisões na comunidade e na natureza.',
        },
      ],
      keyTakeaways: [
        'Pequenas escolhas — como embalagens recicláveis — reduzem bastante o lixo.',
        'Honestidade constrói confiança duradoura com todos.',
      ],
      openQuestions: [
        'O que significa sustentabilidade?',
        'Como pode uma empresa ajudar o ambiente?',
        'Porque é importante a honestidade nos negócios?',
      ],
      tables: [
        {
          title: 'Tabela para o Caderno: Os 3 Pilares da Sustentabilidade',
          caption: 'Copia para veres como tudo está ligado:',
          headers: ['Pilar', 'O que protege?', 'Exemplo na prática'],
          rows: [
            ['Económico', 'A saúde das contas da empresa', 'Gerar lucro justo sem desperdício'],
            ['Social', 'As pessoas da comunidade', 'Respeitar clientes, equipa e fornecedores'],
            ['Ambiental', 'A natureza e os recursos', 'Usar embalagens recicláveis e poupar energia'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Empresa Responsável',
          subtitle: 'Copia estes três ramos para o teu caderno:',
          kind: 'branches',
          nodes: [
            { label: 'Honestidade', sublabel: 'Nunca enganar clientes ou parceiros', highlight: true },
            { label: 'Respeito', sublabel: 'Justiça com equipa e fornecedores' },
            { label: 'Planeta Limpo', sublabel: 'Menos lixo e mais reciclagem' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'VerdePacote',
        sector: 'Comércio Responsável',
        story:
          'Substituiu fita plástica por fita de papel kraft, oferece desconto a quem devolve frascos limpos e garante horários justos à equipa.',
        metrics: [
          { label: 'Pilar Ambiental', value: 'Embalagens recicláveis e menos lixo' },
          { label: 'Pilar Social', value: 'Respeito por trabalhadores e fornecedores' },
          { label: 'Pilar Económico', value: 'Poupança ao reaproveitar frascos' },
        ],
        lessonLearned: 'Reduzir desperdício ajuda o planeta e muitas vezes até poupa dinheiro à empresa!',
      },
    ],
    exercises: [
      {
        id: 'a14-ex1',
        title: 'Escolha sustentável',
        scenario:
          'A tua loja envia pulseiras por correio e precisa de escolher como embalá-las.',
        question: 'Qual é a opção mais responsável e sustentável?',
        choices: [
          {
            key: 'A',
            text: 'Usar envelopes pequenos de cartão reciclado ajustados ao tamanho da pulseira.',
            isCorrect: true,
            feedback: 'Excelente! Reduzes plástico, evitas espaço desperdiçado e proteges o ambiente.',
          },
          {
            key: 'B',
            text: 'Meter cada pulseira dentro de uma caixa enorme cheia de plástico descartável sem necessidade.',
            isCorrect: false,
            feedback: 'Gera desperdício exagerado e poluição desnecessária.',
          },
          {
            key: 'C',
            text: 'Deitar o lixo da oficina diretamente no rio.',
            isCorrect: false,
            feedback: 'Poluir a natureza é totalmente irresponsável.',
          },
          {
            key: 'D',
            text: 'Não enviar o produto ao cliente.',
            isCorrect: false,
            feedback: 'Não cumprir entregas falta ao respeito ao cliente.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a14-q1',
        kind: 'definition',
        question: 'O que procura equilibrar a sustentabilidade numa empresa?',
        options: [
          { key: 'A', text: 'Apenas as cores do logótipo.' },
          { key: 'B', text: 'Os aspetos económicos, sociais e ambientais.' },
          { key: 'C', text: 'Gastar tudo num só dia sem pensar no amanhã.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Certo! Sustentabilidade une resultados económicos, respeito pelas pessoas e cuidado ambiental.',
        explanationWrong: 'A resposta correta é B: sustentabilidade equilibra os pilares económico, social e ambiental.',
      },
      {
        id: 'a14-q2',
        kind: 'application',
        question: 'Como pode uma empresa ajudar o ambiente na prática?',
        options: [
          { key: 'A', text: 'Usando embalagens recicláveis e reduzindo desperdícios de materiais e energia.' },
          { key: 'B', text: 'Deixando todas as luzes ligadas à noite e usando plástico extra sem motivo.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Embalagens recicláveis e redução de desperdícios fazem uma diferença real.',
        explanationWrong: 'A opção A mostra ações concretas: reduzir desperdícios e usar materiais recicláveis.',
      },
      {
        id: 'a14-q3',
        kind: 'comprehension',
        question: 'Quem deve uma empresa respeitar no seu funcionamento diário?',
        options: [
          { key: 'A', text: 'Apenas quem compra mais caro.' },
          { key: 'B', text: 'Ninguém, só o dinheiro importa.' },
          { key: 'C', text: 'Clientes, trabalhadores e fornecedores.' },
        ],
        correctKey: 'C',
        explanationCorrect: 'Exato! Todas as pessoas ligadas à empresa merecem respeito e tratamento justo.',
        explanationWrong: 'A opção C é a correta: uma empresa responsável respeita clientes, trabalhadores e fornecedores.',
      },
      {
        id: 'a14-q4',
        kind: 'comprehension',
        question: 'Porque é que a honestidade é essencial nos negócios?',
        options: [
          { key: 'A', text: 'Porque cria confiança duradoura e uma boa reputação com clientes e parceiros.' },
          { key: 'B', text: 'Porque serve para esconder preços dos produtos.' },
          { key: 'C', text: 'Não traz nenhum benefício.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Correto! A honestidade é a base da confiança entre empresa e comunidade.',
        explanationWrong: 'A opção A está certa: agir com honestidade gera confiança e constrói uma marca respeitada.',
      },
    ],
  },
  {
    id: 15,
    moduleId: 4,
    moduleTitle: 'Módulo 4 — Gerir uma empresa',
    title: 'Criar e apresentar a tua empresa',
    objective: 'Reunir tudo o que foi aprendido nas 14 aulas anteriores para estruturar e apresentar a tua própria empresa com clareza.',
    intro:
      'Chegaste à grande final da escola Business Kids! Está na hora de juntar problema, cliente, marca, produto, preço, marketing e finanças numa apresentação de campeão.',
    kidsFunExample:
      'É como montar o maior robô de LEGO da galáxia: a cabeça é a Marca, os braços são o Produto, as pernas são o Marketing e o coração é o Plano Financeiro! Quando apresentas em 60 segundos, todos batem palmas!',
    iconName: 'Award',
    illustrationCaption: 'Todos os 7 pilares unidos numa apresentação clara, confiante e pronta a convencer!',
    learningGoals: [
      'Reunir os 7 elementos essenciais de uma empresa completa',
      'Responder às 5 perguntas chave de apresentação (pitch)',
      'Concluir o programa Business Kids e conquistar o Certificado oficial',
    ],
    mascotTip:
      'Quando apresentares a tua empresa, fala devagar, sorri e começa sempre pelo problema que resolves — todos vão ficar atentos!',
    mascotSuccessMsg:
      'PARABÉNS, EMPREENDEDOR! Concluíste todas as 15 aulas da Business Kids e desbloqueaste o teu Certificado oficial!',
    explanationIntro:
      'Ao longo de 14 aulas aprendeste cada peça do puzzle empresarial. Agora vais encaixar todas as peças para construir e apresentar o teu próprio projeto de empresa.',
    explanationSections: [
      {
        id: 'a15-s1',
        heading: '1. Os 7 elementos indispensáveis da tua empresa',
        body: [
          'Antes de subir ao palco (ou mostrar à família e colegas), confirma que a tua empresa tem: 1) Nome e identidade visual (marca/logótipo); 2) Produto ou serviço claro; 3) Público-alvo definido; 4) Análise da concorrência e diferenciação; 5) Preço e custos calculados; 6) Estratégia de marketing verdadeira; 7) Plano financeiro com receitas, despesas e lucro.',
        ],
        glossaryTerms: [
          {
            term: 'Pitch (Apresentação)',
            meaning: 'Explicação curta, clara e entusiástica de uma ideia de empresa para mostrar o seu valor em poucos minutos.',
          },
        ],
        realWorldExample: {
          title: 'Um roteiro de 60 segundos que funciona sempre',
          story:
            '"Olá! Somos a [Marca]. Reparámos que [Problema]. Criámos [Produto/Serviço] para [Público-alvo]. Diferenciamo-nos por [Diferencial]. Cada unidade custa [Custo] e vendemos por [Preço], gerando [Lucro] com foco sustentável!"',
        },
        memorizeHighlight:
          'Uma grande apresentação responde com clareza: Que problema resolve? Para quem? Como é diferente? Como divulga? Como gera lucro?',
      },
    ],
    finalSummary:
      'Criar uma empresa junta identidade visual, produto/serviço, público-alvo, diferenciação frente à concorrência, preços, marketing e gestão financeira sustentável.',
    notebook: {
      summaryPoints: [
        'Uma empresa completa precisa de: Nome e identidade visual.',
        'Produto ou serviço útil e testado.',
        'Público-alvo claramente definido.',
        'Estudo da concorrência e fator de diferenciação.',
        'Preços, custos e plano financeiro equilibrado.',
        'Estratégia de marketing e atendimento responsável.',
      ],
      definitions: [
        {
          term: 'Plano da Empresa',
          definition: 'Resumo organizado de todos os elementos que fazem a empresa funcionar e crescer.',
        },
        {
          term: 'Pitch',
          definition: 'Apresentação rápida e clara da ideia de negócio.',
        },
      ],
      keyTakeaways: [
        'Cada aula anterior constrói uma parte essencial da tua empresa.',
        'Podes aplicar já estes conhecimentos nas ferramentas de empresa do teu espaço de trabalho.',
      ],
      openQuestions: [
        'Que problema resolve a tua empresa?',
        'Quem são os teus clientes (público-alvo)?',
        'O que torna a tua empresa diferente da concorrência?',
        'Como vais divulgar os teus produtos ou serviços?',
        'Como vais garantir lucro e responsabilidade?',
      ],
      tables: [
        {
          title: 'Tabela Final do Caderno: Mapa da Tua Empresa',
          caption: 'Preenche esta tabela com a tua ideia para apresentares à turma ou família:',
          headers: ['Pergunta Chave', 'O que explicar no Pitch'],
          rows: [
            ['1. Que problema resolve?', 'A necessidade real do cliente'],
            ['2. Quem são os clientes?', 'O teu público-alvo'],
            ['3. Como se destaca?', 'A diferença face à concorrência'],
            ['4. Como divulgar e ganhar?', 'Marketing verdadeiro + Preço acima do custo'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema Final: Os 7 Pilares da Empresa Completa',
          subtitle: 'Copia o mapa completo do programa Business Kids:',
          kind: 'flow',
          nodes: [
            { label: 'Marca', sublabel: 'Nome e logótipo' },
            { label: 'Oferta & Público', sublabel: 'Produto/serviço e clientes' },
            { label: 'Diferença & Preço', sublabel: 'Valor e lucro', highlight: true },
            { label: 'Marketing & Ética', sublabel: 'Divulgação e sustentabilidade' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'EcoLanche Escola',
        sector: 'Projeto Completo Business Kids',
        story:
          'Une as 14 aulas: caixinhas de fruta cortada (produto), para estudantes ocupados (público-alvo), embalagens compostáveis (sustentabilidade), custo 1,50 € / preço 3,00 € (lucro bruto 1,50 €), cartazes na escola (marketing) e logótipo verde alegre (marca).',
        metrics: [
          { label: 'Problema → Solução', value: 'Falta de tempo → Lanches frescos prontos' },
          { label: 'Preço vs. Custo', value: '3,00 € − 1,50 € = 1,50 € lucro/caixa' },
          { label: 'Diferencial', value: 'Zero plástico + fruta local' },
        ],
        lessonLearned: 'Quando todas as peças encaixam, a apresentação torna-se natural e convincente!',
      },
    ],
    exercises: [
      {
        id: 'a15-ex1',
        title: 'Prepara a tua resposta de Pitch',
        scenario:
          'Vais apresentar a tua empresa em 2 minutos a colegas, pais e professores.',
        question: 'Qual é a melhor estrutura para começar a tua apresentação?',
        choices: [
          {
            key: 'A',
            text: 'Começar por mostrar o problema real que resolves, quem são os clientes e como o teu produto funciona.',
            isCorrect: true,
            feedback: 'Excelente! Começar pelo problema e pelos clientes prende logo a atenção de quem ouve.',
          },
          {
            key: 'B',
            text: 'Ler apenas uma lista de 40 números sem explicar o que a empresa faz.',
            isCorrect: false,
            feedback: 'Se as pessoas não entenderem o produto e o problema primeiro, os números não fazem sentido.',
          },
          {
            key: 'C',
            text: 'Dizer que ainda não pensaste nos custos nem nos clientes.',
            isCorrect: false,
            feedback: 'Uma empresa completa precisa de ter público-alvo e preços pensados.',
          },
          {
            key: 'D',
            text: 'Ficar em silêncio e não responder às perguntas finais.',
            isCorrect: false,
            feedback: 'Apresentar é partilhar a tua ideia com clareza e entusiasmo!',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a15-q1',
        kind: 'comprehension',
        question: 'Quais elementos fundamentais devem fazer parte da criação de uma empresa completa?',
        options: [
          { key: 'A', text: 'Identidade, produto/serviço, público-alvo, concorrência, preços, marketing e plano financeiro.' },
          { key: 'B', text: 'Apenas um nome bonito sem produto nem clientes.' },
          { key: 'C', text: 'Somente um cartaz sem saber custos.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! Todos estes 7 pilares trabalham juntos para o sucesso da empresa.',
        explanationWrong: 'A resposta correta é A: uma empresa sólida une todos os pilares aprendidos nas 14 aulas.',
      },
      {
        id: 'a15-q2',
        kind: 'application',
        question: 'Ao apresentar a tua empresa (Pitch), o que ajuda logo a mostrar porque os clientes precisam dela?',
        options: [
          { key: 'A', text: 'Dizer qual é a cor da tua cadeira favorita.' },
          { key: 'B', text: 'Explicar que problema real a empresa resolve e para quem.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Exato! Mostrar o problema resolvido e o público comprova a utilidade do negócio.',
        explanationWrong: 'A opção B é a correta: começar pelo problema e pelos clientes revela o valor da ideia.',
      },
      {
        id: 'a15-q3',
        kind: 'comprehension',
        question: 'Porque deves explicar na apresentação o que torna a tua empresa diferente da concorrência?',
        options: [
          { key: 'A', text: 'Para mostrar porque os clientes te vão escolher em vez das outras opções.' },
          { key: 'B', text: 'Para copiar exatamente tudo igual aos outros.' },
          { key: 'C', text: 'Para esconder os benefícios do produto.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Mostrar a tua diferenciação prova porque o negócio se destaca.',
        explanationWrong: 'A opção A explica o motivo: mostrar o diferencial convence o cliente a escolher-te.',
      },
      {
        id: 'a15-q4',
        kind: 'comprehension',
        question: 'Quando uma empresa garante receitas superiores às despesas com honestidade, o que alcança?',
        options: [
          { key: 'A', text: 'Prejuízo certo todos os meses.' },
          { key: 'B', text: 'Falta de clientes.' },
          { key: 'C', text: 'Lucro, estabilidade financeira e impacto positivo duradouro.' },
        ],
        correctKey: 'C',
        explanationCorrect: 'Excelente! Receitas acima das despesas e responsabilidade geram lucro para crescer!',
        explanationWrong: 'A opção C está correta: boa gestão financeira e ética geram lucro e estabilidade.',
      },
    ],
  },
];
