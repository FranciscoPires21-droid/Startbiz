import { BusinessKidsLesson } from '../../types';

export const MODULE_2_LESSONS: BusinessKidsLesson[] = [
  {
    id: 4,
    moduleId: 2,
    moduleTitle: 'Módulo 2 — Criar uma empresa',
    title: 'Criar uma ideia de negócio',
    objective: 'Aprender a transformar uma oportunidade identificada numa ideia clara, útil e possível de realizar.',
    intro:
      'Ter mil ideias é ótimo, mas uma boa ideia de negócio precisa de responder a três perguntas simples: É útil? Para quem é? Conseguimos mesmo fazê-la?',
    kidsFunExample:
      'Querer construir um carro voador com 20€ de mesada parece giro, mas é impossível hoje! Já vender estojos pintados com o super-herói ou dinossauro favorito de cada colega? É útil, divertido e totalmente possível!',
    iconName: 'Sparkles',
    illustrationCaption: 'Da faísca criativa a um projeto realista, útil e pronto para sair do papel.',
    learningGoals: [
      'Explicar o que é uma ideia de negócio',
      'Avaliar se uma ideia tem utilidade e é possível de concretizar',
      'Definir quem vai usar o produto ou serviço desde o início',
    ],
    mascotTip:
      'Antes de começares em grande, faz um teste pequeno! Se 5 amigos adorarem a tua ideia, já estás no bom caminho.',
    mascotSuccessMsg:
      'Fantástico! Agora já sabes distinguir uma ideia solta de uma verdadeira ideia de negócio.',
    explanationIntro:
      'Na aula anterior descobriste oportunidades. Agora vamos transformar essas oportunidades numa proposta clara de produto ou serviço — aquilo a que chamamos ideia de negócio.',
    explanationSections: [
      {
        id: 'a4-s1',
        heading: '1. O que é uma ideia de negócio?',
        body: [
          'Uma ideia de negócio é uma proposta concreta do produto ou serviço que queres criar para resolver um problema ou melhorar o dia de alguém.',
          'Não basta dizer "quero vender coisas". Uma ideia clara diz exatamente o que vais fazer: por exemplo, "vender estojos e cadernos personalizados com o nome e os desenhos preferidos de cada aluno".',
        ],
        glossaryTerms: [
          {
            term: 'Ideia de negócio',
            meaning: 'Descrição clara do produto ou serviço que uma empresa pretende oferecer e do valor que traz aos clientes.',
          },
          {
            term: 'Utilidade',
            meaning: 'O grau em que algo realmente ajuda, facilita ou alegra a vida de quem o compra.',
          },
        ],
        realWorldExample: {
          title: 'Loja online de material escolar personalizado',
          story:
            'Em vez de vender cadernos iguais a todos os outros, um estudante cria uma pequena loja online onde cada colega escolhe a cor da capa, o nome e autocolantes temáticos. O material continua útil, mas torna-se único!',
        },
        memorizeHighlight:
          'Uma boa ideia de negócio junta utilidade real com uma proposta clara do que vais oferecer.',
      },
      {
        id: 'a4-s2',
        heading: '2. O teste das 3 perguntas antes de avançar',
        body: [
          'Antes de gastar tempo ou dinheiro, testa sempre a tua ideia com três filtros:',
          '1) Tem utilidade real? (Resolve um problema ou desejo verdadeiro?) — 2) Quem vai utilizar? (É para crianças, pais, professores, atletas?) — 3) É possível concretizar? (Tens os materiais, tempo e conhecimentos necessários para começar?)',
        ],
        glossaryTerms: [
          {
            term: 'Viabilidade',
            meaning: 'Saber se uma ideia é mesmo possível de construir e entregar com os recursos que temos disponíveis.',
          },
        ],
        realWorldExample: {
          title: 'Começar pelo que é possível hoje',
          story:
            'Se não tens uma gráfica industrial, não faz mal! Podes começar por personalizar capas com impressora doméstica, papel autocolante resistente e entrega na escola.',
        },
        memorizeHighlight:
          'Avalia sempre: utilidade + quem vai utilizar + se é possível concretizar.',
      },
    ],
    finalSummary:
      'Uma ideia de negócio é uma proposta para criar um produto ou serviço útil. Antes de avançar, analisamos quem a vai usar e se conseguimos concretizá-la.',
    notebook: {
      summaryPoints: [
        'Uma ideia de negócio é uma proposta para criar um produto ou serviço.',
        'Uma boa ideia deve ter utilidade.',
        'Antes de começar, devemos pensar em quem vai utilizar o nosso produto.',
        'Devemos avaliar se a ideia é possível de concretizar.',
      ],
      definitions: [
        {
          term: 'Ideia de Negócio',
          definition: 'Proposta clara do produto ou serviço que a empresa vai vender.',
        },
        {
          term: 'Viabilidade',
          definition: 'Análise para confirmar se é possível produzir e vender a ideia com os meios disponíveis.',
        },
      ],
      keyTakeaways: [
        'Ideias boas resolvem necessidades e adaptam-se a quem as usa.',
        'Começar de forma simples permite testar a ideia sem grandes riscos.',
      ],
      openQuestions: [
        'O que é uma ideia de negócio?',
        'O que devemos analisar antes de avançar com uma ideia?',
        'Escreve no teu caderno uma ideia para uma pequena empresa que gostavas de criar.',
      ],
      tables: [
        {
          title: 'Tabela das 3 Perguntas para Testar uma Ideia',
          caption: 'Desenha esta grelha no teu caderno antes de avançar:',
          headers: ['Pergunta', 'O que verificar?', 'Exemplo: Estojos Personalizados'],
          rows: [
            ['1. Tem utilidade?', 'Resolve uma necessidade ou desejo?', 'Sim, evita perder material escolar'],
            ['2. Quem vai usar?', 'Quem são os utilizadores?', 'Estudantes do 1.º ao 9.º ano'],
            ['3. É possível fazer?', 'Temos tempo e materiais?', 'Sim, papel autocolante e canetas'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Filtro da Boa Ideia',
          kind: 'flow',
          nodes: [
            { label: 'Ideia Inicial', sublabel: 'O que quero criar?' },
            { label: 'É Útil?', sublabel: 'Ajuda alguém real?' },
            { label: 'É Viável?', sublabel: 'Consigo fazer agora?', highlight: true },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'CadernoMeu',
        sector: 'Material Escolar Personalizado',
        story:
          'Permite aos alunos escolher a cor da lombada, etiquetas com o nome da turma e horário semanal impresso dentro da capa.',
        metrics: [
          { label: 'Utilidade', value: 'Evita perder material e organiza o horário' },
          { label: 'Quem utiliza', value: 'Estudantes do 1.º ao 9.º ano' },
          { label: 'Como começar', value: 'Encomendas semanais por formulário' },
        ],
        lessonLearned: 'Pequenos detalhes úteis transformam objetos comuns numa ideia atrativa.',
      },
    ],
    exercises: [
      {
        id: 'a4-ex1',
        title: 'Aprovar ou melhorar a ideia?',
        scenario:
          'O Miguel quer abrir um negócio esta semana para construir foguetões espaciais reais no quintal de casa, mas só tem 30 euros de poupanças.',
        question: 'O que falha principalmente na análise desta ideia para começar já?',
        choices: [
          {
            key: 'A',
            text: 'Não é possível de concretizar com os recursos e segurança disponíveis neste momento.',
            isCorrect: true,
            feedback: 'Correto! A ideia pode inspirar um projeto de maquetes espaciais educativas, mas foguetões reais não são viáveis com 30 euros.',
          },
          {
            key: 'B',
            text: 'O espaço não é interessante para ninguém.',
            isCorrect: false,
            feedback: 'O tema espaço desperta muita curiosidade; o obstáculo é conseguir concretizar com segurança e orçamento.',
          },
          {
            key: 'C',
            text: 'Porque 30 euros são dinheiro a mais.',
            isCorrect: false,
            feedback: 'Pelo contrário, construir um foguetão real custaria milhões.',
          },
          {
            key: 'D',
            text: 'Porque o Miguel devia primeiro criar um logótipo sem pensar no produto.',
            isCorrect: false,
            feedback: 'Primeiro analisamos se o produto é útil e possível; só depois vem o logótipo.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a4-q1',
        kind: 'definition',
        question: 'O que é uma ideia de negócio?',
        options: [
          { key: 'A', text: 'Uma proposta clara para criar um produto ou serviço útil.' },
          { key: 'B', text: 'Um desenho aleatório sem nenhuma utilidade.' },
          { key: 'C', text: 'Comprar coisas apenas para guardar em casa.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! Uma ideia de negócio descreve o produto ou serviço que queremos criar para os clientes.',
        explanationWrong: 'Uma ideia de negócio é uma proposta concreta para criar um produto ou serviço útil.',
      },
      {
        id: 'a4-q2',
        kind: 'comprehension',
        question: 'Qual é uma característica indispensável de uma boa ideia de negócio?',
        options: [
          { key: 'A', text: 'Custar sempre mais de mil euros.' },
          { key: 'B', text: 'Ter utilidade real para quem a vai usar.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Muito bem! Se um produto ou serviço não tiver utilidade, as pessoas não vão querer comprá-lo.',
        explanationWrong: 'Para ter sucesso, uma boa ideia deve ter utilidade e responder a uma necessidade ou desejo real.',
      },
      {
        id: 'a4-q3',
        kind: 'comprehension',
        question: 'O que devemos analisar antes de avançar com uma ideia de negócio?',
        options: [
          { key: 'A', text: 'Quem vai utilizar a oferta e se é possível concretizar a ideia.' },
          { key: 'B', text: 'Apenas a cor do papel de embrulho.' },
          { key: 'C', text: 'Quantos feriados existem no próximo ano.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Exato! Conhecer quem vai usar e confirmar que a ideia é realizável evita desperdícios.',
        explanationWrong: 'Antes de começar, analisamos quem vai utilizar a nossa solução e se temos condições para a concretizar.',
      },
      {
        id: 'a4-q4',
        kind: 'application',
        question: 'A Sara quer criar material escolar personalizado. Como pode testar se é viável?',
        options: [
          { key: 'A', text: 'Calcular o custo de 10 cadernos e perguntar a colegas se comprariam.' },
          { key: 'B', text: 'Alugar um armazém gigante antes de ter um único cliente.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Perfeito! Calcular custos pequenos e ouvir futuros utilizadores mostra logo se a ideia funciona.',
        explanationWrong: 'Testar custos pequenos e interesse real dos colegas é a melhor forma de validar a viabilidade.',
      },
    ],
  },
  {
    id: 5,
    moduleId: 2,
    moduleTitle: 'Módulo 2 — Criar uma empresa',
    title: 'Conhecer os clientes',
    objective: 'Descobrir quem são os clientes, o que significa público-alvo e como ouvir as suas necessidades.',
    intro:
      'Tentar vender exatamente a mesma coisa a toda a gente ao mesmo tempo raramente funciona. Vamos aprender a descobrir quem realmente precisa do teu negócio!',
    kidsFunExample:
      'Não ias tentar vender chupetas de bebé a um avô que só quer um jornal, pois não?! Cada negócio tem o seu Público-Alvo — e perguntar antes com um pequeno inquérito evita surpresas!',
    iconName: 'Users',
    illustrationCaption: 'Ouvir o público-alvo através de perguntas e inquéritos ajuda a criar produtos certeiros.',
    learningGoals: [
      'Explicar a diferença entre cliente e público-alvo',
      'Identificar o público-alvo certo para diferentes negócios',
      'Usar perguntas e inquéritos simples para conhecer clientes',
    ],
    mascotTip:
      'Queres saber se o teu produto agrada? Faz 3 perguntas diretas a quem o vai usar. Ouvir vale ouro!',
    mascotSuccessMsg:
      'Excelente! Conheces agora um dos maiores segredos das empresas de sucesso: ouvir os clientes primeiro.',
    explanationIntro:
      'Imagina que abres uma loja com os melhores jogos de tabuleiro infantis do mundo, mas só colocas anúncios em revistas para engenheiros de pontes. Algo não bate certo, pois não? É por isso que precisamos de conhecer os clientes.',
    explanationSections: [
      {
        id: 'a5-s1',
        heading: '1. Cliente vs. Público-alvo',
        body: [
          'Um cliente é a pessoa (ou empresa) que compra e paga por um produto ou serviço.',
          'O público-alvo é o grupo específico de pessoas a quem a empresa pretende vender. Por exemplo, numa loja de brinquedos, o público-alvo são sobretudo crianças (que brincam) e as suas famílias (que escolhem e compram). Já uma loja de computadores profissionais terá um público-alvo diferente, como estudantes universitários ou empresas.',
        ],
        glossaryTerms: [
          {
            term: 'Cliente',
            meaning: 'Quem adquire um produto ou serviço da nossa empresa.',
          },
          {
            term: 'Público-alvo',
            meaning: 'O grupo de pessoas com gostos, idades ou necessidades parecidas para quem desenhamos o nosso negócio.',
          },
        ],
        realWorldExample: {
          title: 'Loja de brinquedos vs. Loja de computadores',
          story:
            'A loja de brinquedos usa cores alegres, prateleiras baixas e jogos educativos porque pensa nas crianças e nos pais. A loja de computadores destaca memória, bateria e assistência técnica porque pensa em quem estuda ou trabalha.',
        },
        memorizeHighlight:
          'Conhecer o público-alvo ajuda a criar produtos melhores, comunicar melhor e vender mais.',
      },
      {
        id: 'a5-s2',
        heading: '2. Como conhecer o que os clientes querem?',
        body: [
          'Em vez de adivinhar, as empresas fazem perguntas diretas, observam comportamentos e criam inquéritos curtos.',
          'Um inquérito de 3 ou 4 perguntas (ex.: "Qual é a tua cor favorita?", "Quanto costumas pagar por um estojo?", "O que falta nos estojos atuais?") dá pistas preciosas antes de produzir em quantidade.',
        ],
        glossaryTerms: [
          {
            term: 'Inquérito',
            meaning: 'Conjunto pequeno e organizado de perguntas feitas a várias pessoas para descobrir gostos, hábitos e opiniões.',
          },
        ],
        realWorldExample: {
          title: 'Inquérito antes da feira de escola',
          story:
            'Antes de fazer pulseiras, a turma perguntou a 30 colegas se preferiam cores néon ou tons pastel. Como 24 escolheram tons pastel, produziram sobretudo essas — e venderam quase tudo!',
        },
        memorizeHighlight:
          'Perguntar primeiro poupa dinheiro e garante produtos que os clientes realmente desejam.',
      },
    ],
    finalSummary:
      'Cliente é quem compra; público-alvo é o grupo de pessoas para quem vendemos. Inquéritos e conversas ajudam a criar produtos mais adequados.',
    notebook: {
      summaryPoints: [
        'Um cliente é alguém que compra um produto ou serviço.',
        'O público-alvo é o grupo de pessoas a quem uma empresa pretende vender.',
        'Conhecer os clientes permite desenvolver produtos mais adequados.',
        'As empresas podem fazer perguntas e inquéritos para conhecer as necessidades dos clientes.',
      ],
      definitions: [
        {
          term: 'Cliente',
          definition: 'Pessoa ou organização que compra um produto ou serviço.',
        },
        {
          term: 'Público-alvo',
          definition: 'Grupo específico de pessoas para quem a empresa planeia vender.',
        },
        {
          term: 'Inquérito',
          definition: 'Questionário usado para conhecer opiniões, preferências e necessidades dos clientes.',
        },
      ],
      keyTakeaways: [
        'Cada negócio tem um público-alvo próprio com necessidades específicas.',
        'Nunca devemos adivinhar o que o cliente quer quando podemos perguntar.',
      ],
      openQuestions: [
        'O que é um cliente?',
        'O que significa público-alvo?',
        'Qual seria o público-alvo de uma loja de brinquedos?',
      ],
      tables: [
        {
          title: 'Tabela: Exemplos de Público-Alvo por Empresa',
          caption: 'Anota estes exemplos no teu caderno:',
          headers: ['Tipo de Empresa', 'Público-Alvo Principal', 'O que mais valoriza?'],
          rows: [
            ['Loja de Brinquedos', 'Crianças e suas famílias', 'Diversão, cores e segurança'],
            ['Loja de Computadores', 'Estudantes e profissionais', 'Velocidade, bateria e garantia'],
            ['Banca de Pulseiras na Escola', 'Colegas e amigos da escola', 'Cores da moda e preço acessível'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Como Conhecer Melhor o Público-Alvo',
          kind: 'branches',
          nodes: [
            { label: 'Inquéritos Curtos', sublabel: '3 a 4 perguntas simples' },
            { label: 'Conversa Direta', sublabel: 'Ouvir o que gostam ou falta', highlight: true },
            { label: 'Teste de Amostra', sublabel: 'Ver a reação ao produto' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'BrincaMais',
        sector: 'Brinquedos Educativos',
        story:
          'Para decidir os novos jogos de cartas, a BrincaMais convidou 15 crianças e pais para testar 2 protótipos e responder a 4 perguntas rápidas.',
        metrics: [
          { label: 'Público-alvo', value: 'Crianças (6–12 anos) e famílias' },
          { label: 'Ferramenta usada', value: 'Inquérito curto + teste de jogo' },
          { label: 'Melhoria descoberta', value: 'Regras escritas com letra maior' },
        ],
        lessonLearned: 'Testar com o público-alvo revela detalhes que o criador não vê sozinho.',
      },
    ],
    exercises: [
      {
        id: 'a5-ex1',
        title: 'Escolhe o público-alvo certo',
        scenario:
          'O João desenhou chuteiras muito leves com pitões próprios para relva sintética.',
        question: 'Quem é o público-alvo principal deste produto?',
        choices: [
          {
            key: 'A',
            text: 'Praticantes e equipas jovens de futebol que jogam em relva sintética.',
            isCorrect: true,
            feedback: 'Exato! Essas pessoas precisam diretamente do produto que o João desenvolveu.',
          },
          {
            key: 'B',
            text: 'Pessoas que praticam apenas natação em piscina.',
            isCorrect: false,
            feedback: 'Nadadores não usam chuteiras de futebol dentro de água.',
          },
          {
            key: 'C',
            text: 'Apenas pessoas que nunca praticam desporto ao ar livre.',
            isCorrect: false,
            feedback: 'Quem não joga futebol não tem utilidade direta para chuteiras.',
          },
          {
            key: 'D',
            text: 'Animais de estimação.',
            isCorrect: false,
            feedback: 'Chuteiras desportivas destinam-se a jogadores.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a5-q1',
        kind: 'definition',
        question: 'O que é um cliente?',
        options: [
          { key: 'A', text: 'Alguém que compra um produto ou serviço de uma empresa.' },
          { key: 'B', text: 'O nome da rua onde fica a fábrica.' },
          { key: 'C', text: 'Uma máquina que imprime etiquetas.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! Cliente é quem adquire o produto ou serviço.',
        explanationWrong: 'Um cliente é qualquer pessoa ou organização que compra um produto ou serviço.',
      },
      {
        id: 'a5-q2',
        kind: 'definition',
        question: 'O que significa "público-alvo"?',
        options: [
          { key: 'A', text: 'Apenas os trabalhadores da empresa.' },
          { key: 'B', text: 'O grupo de pessoas a quem a empresa pretende vender.' },
          { key: 'C', text: 'O preço mais alto de uma loja.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Muito bem! O público-alvo é o grupo de pessoas certo para a oferta da empresa.',
        explanationWrong: 'Público-alvo designa o grupo específico de pessoas que a empresa quer alcançar e servir.',
      },
      {
        id: 'a5-q3',
        kind: 'application',
        question: 'Qual é o público-alvo principal de uma loja de brinquedos?',
        options: [
          { key: 'A', text: 'Crianças e as suas famílias.' },
          { key: 'B', text: 'Empresas de construção de pontes.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Exato! As crianças escolhem e brincam, e as famílias costumam participar na compra.',
        explanationWrong: 'Uma loja de brinquedos serve principalmente crianças e as famílias que procuram jogos ou presentes.',
      },
      {
        id: 'a5-q4',
        kind: 'comprehension',
        question: 'Que ferramenta simples ajuda a descobrir o que os clientes realmente querem?',
        options: [
          { key: 'A', text: 'Fazer perguntas e inquéritos curtos.' },
          { key: 'B', text: 'Adivinhar de olhos fechados sem perguntar nada.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Correto! Perguntas e inquéritos revelam o que o público realmente valoriza.',
        explanationWrong: 'Fazer perguntas diretas e inquéritos permite recolher informação real sobre o que os clientes desejam.',
      },
    ],
  },
  {
    id: 6,
    moduleId: 2,
    moduleTitle: 'Módulo 2 — Criar uma empresa',
    title: 'Estudar a concorrência',
    objective: 'Compreender quem são os concorrentes, como aprender com eles e como diferenciar uma empresa com inovação.',
    intro:
      'Quase nunca somos os únicos a vender algo parecido. Mas isso não é mau! Estudar outras empresas mostra o que já existe e onde podemos fazer ainda melhor.',
    kidsFunExample:
      'Se 3 amigos vendem exatamente o mesmo sumo de laranja na feira, porque hão-de escolher o teu? Dá um copo com nome escrito, junta hortelã fresca e sorri mais do que ninguém! Copiar é aborrecido — diferenciar é ser campeão!',
    iconName: 'Compass',
    illustrationCaption: 'Diferenciar-se pelo valor, atendimento ou inovação é muito mais forte do que copiar.',
    learningGoals: [
      'Explicar o que são empresas concorrentes',
      'Compreender porque vale a pena analisar a concorrência',
      'Identificar formas reais de diferenciação sem copiar',
    ],
    mascotTip:
      'Nunca copies um concorrente ponto por ponto! Observa o que falta no serviço deles e faz disso o teu ponto forte.',
    mascotSuccessMsg:
      'Incrível! Completaste o Módulo 2 — já dominas ideia, clientes e concorrência e ganhaste a Medalha de Arquiteto de Empresas!',
    explanationIntro:
      'Imagina duas lojas na mesma rua que vendem ténis. Como é que os clientes decidem em qual entrar? É aí que entra a concorrência e o poder da diferenciação.',
    explanationSections: [
      {
        id: 'a6-s1',
        heading: '1. O que são concorrentes?',
        body: [
          'Concorrentes são empresas que oferecem produtos ou serviços semelhantes aos nossos para o mesmo grupo de clientes.',
          'Estudar a concorrência não significa copiar nem falar mal dos outros. Significa observar preços, qualidade, formas de atendimento e pontos onde os clientes ainda ficam insatisfeitos.',
        ],
        glossaryTerms: [
          {
            term: 'Concorrentes',
            meaning: 'Empresas que disputam a atenção dos mesmos clientes com ofertas parecidas.',
          },
          {
            term: 'Diferenciação',
            meaning: 'Tornar a nossa empresa única através de vantagens claras que os clientes notam e apreciam.',
          },
        ],
        realWorldExample: {
          title: 'Duas lojas de ténis na mesma cidade',
          story:
            'A Loja A vende ténis simples a preços muito acessíveis. A Loja B destaca-se por deixar cada cliente escolher atacadores coloridos, palmilhas especiais e desenhar iniciais no calcanhar. Ambas podem ter sucesso porque se diferenciam!',
        },
        memorizeHighlight:
          'Copiar não é o mesmo que inovar: estuda o mercado para descobrir oportunidades onde podes fazer melhor.',
      },
      {
        id: 'a6-s2',
        heading: '2. Quatro formas de diferenciar a tua empresa',
        body: [
          'Uma empresa pode destacar-se por: 1) Preço justo e acessível; 2) Qualidade superior e durabilidade; 3) Atendimento simpático e rápido; 4) Inovação e personalização.',
          'Quando sabes qual é o teu diferencial, os clientes têm um motivo claro para te escolher a ti.',
        ],
        glossaryTerms: [
          {
            term: 'Inovação',
            meaning: 'Introduzir uma ideia nova ou melhorar claramente um produto, serviço ou processo já existente.',
          },
        ],
        realWorldExample: {
          title: 'Gelataria do bairro vs. Gelataria criativa',
          story:
            'Se todas as gelatarias vendem apenas chocolate e morango, uma nova gelataria pode diferenciar-se com opções sem alergénios, sabores de fruta fresca local e copos comestíveis.',
        },
        memorizeHighlight:
          'Diferenciação = Preço, Qualidade, Atendimento ou Inovação.',
      },
    ],
    finalSummary:
      'Concorrentes são empresas com ofertas semelhantes. Estudá-las ajuda a encontrar falhas do mercado e a diferenciar a nossa empresa pela inovação, qualidade, preço ou atendimento.',
    notebook: {
      summaryPoints: [
        'Concorrentes são empresas que oferecem produtos ou serviços semelhantes.',
        'Estudar a concorrência ajuda a descobrir oportunidades.',
        'Uma empresa pode diferenciar-se pelo preço, qualidade, atendimento ou inovação.',
        'Copiar não é o mesmo que inovar.',
      ],
      definitions: [
        {
          term: 'Concorrentes',
          definition: 'Empresas que vendem produtos ou serviços parecidos para os mesmos clientes.',
        },
        {
          term: 'Diferenciação',
          definition: 'Aquilo que torna uma empresa especial e melhor em algum aspeto face aos concorrentes.',
        },
        {
          term: 'Inovação',
          definition: 'Criar algo novo ou melhorar de forma útil o que já existe.',
        },
      ],
      keyTakeaways: [
        'A concorrência mostra que existe procura pelo produto.',
        'O segredo não é imitar igual, mas melhorar onde os outros ainda falham.',
      ],
      openQuestions: [
        'O que são concorrentes?',
        'Porque devemos estudar outras empresas?',
        'Indica duas formas de uma empresa se diferenciar da concorrência.',
      ],
      tables: [
        {
          title: 'Tabela: 4 Formas de Diferenciar uma Empresa',
          caption: 'Anota estes 4 caminhos no teu caderno:',
          headers: ['Fator de Diferenciação', 'Como funciona?', 'Exemplo prático'],
          rows: [
            ['Preço', 'Oferecer um valor mais acessível', 'Caderno simples mais económico'],
            ['Qualidade', 'Usar materiais mais fortes', 'Ténis com costuras reforçadas'],
            ['Atendimento', 'Ser mais simpático e rápido', 'Responder com sorriso e ajuda'],
            ['Inovação', 'Trazer algo novo ou personalizado', 'Ténis com desenho ao gosto do cliente'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Copiar vs. Inovar',
          kind: 'flow',
          nodes: [
            { label: 'Estudar Concorrentes', sublabel: 'Ver o que já fazem' },
            { label: 'Encontrar Falhas', sublabel: 'O que falta aos clientes?' },
            { label: 'Inovar e Diferenciar', sublabel: 'Fazer ainda melhor!', highlight: true },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'Passo Único Ténis',
        sector: 'Calçado Personalizado',
        story:
          'Várias lojas vendiam os mesmos ténis brancos. A Passo Único passou a incluir um kit gratuito de personalização com tintas laváveis e atendimento por vídeo.',
        metrics: [
          { label: 'Diferencial principal', value: 'Inovação + Personalização' },
          { label: 'Efeito nos clientes', value: 'Recomendação entre amigos' },
          { label: 'Erro evitado', value: 'Não copiar apenas o preço mais baixo' },
        ],
        lessonLearned: 'Pequenas melhorias criativas criam uma vantagem que os clientes adoram.',
      },
    ],
    exercises: [
      {
        id: 'a6-ex1',
        title: 'Inovar em vez de copiar',
        scenario:
          'Há três bancas de sumos naturais na feira da escola, e todas vendem exatamente sumo de laranja em copos simples.',
        question: 'Qual é a melhor estratégia de diferenciação para a tua nova banca?',
        choices: [
          {
            key: 'A',
            text: 'Vender o mesmo sumo de laranja exatamente igual sem mudar nada.',
            isCorrect: false,
            feedback: 'Se fores exatamente igual às outras três bancas, o cliente não tem razão especial para te escolher.',
          },
          {
            key: 'B',
            text: 'Oferecer combinações criativas de fruta fresca, copos reutilizáveis com nome e atendimento rápido.',
            isCorrect: true,
            feedback: 'Fantástico! Combinas inovação, qualidade e atendimento para te destacares logo.',
          },
          {
            key: 'C',
            text: 'Deitar água nos sumos dos concorrentes.',
            isCorrect: false,
            feedback: 'Isso seria desonesto e nada responsável.',
          },
          {
            key: 'D',
            text: 'Fechar antes da feira abrir.',
            isCorrect: false,
            feedback: 'Desistir não resolve o desafio da concorrência.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a6-q1',
        kind: 'definition',
        question: 'O que são concorrentes?',
        options: [
          { key: 'A', text: 'Empresas que oferecem produtos ou serviços semelhantes aos nossos.' },
          { key: 'B', text: 'Os clientes que compram todos os meses.' },
          { key: 'C', text: 'Os colegas da nossa própria equipa.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! Concorrentes são empresas que competem no mesmo mercado com ofertas parecidas.',
        explanationWrong: 'Concorrentes são outras empresas que oferecem produtos ou serviços semelhantes ao mesmo público.',
      },
      {
        id: 'a6-q2',
        kind: 'comprehension',
        question: 'Porque é útil estudar a concorrência?',
        options: [
          { key: 'A', text: 'Para descobrir oportunidades e perceber como podemos fazer melhor.' },
          { key: 'B', text: 'Para copiar exatamente o logótipo de outra marca.' },
          { key: 'C', text: 'Para desistir antes de tentar.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Analisar outras empresas mostra onde há oportunidades de melhoria e inovação.',
        explanationWrong: 'Estudar a concorrência permite descobrir oportunidades e formas inteligentes de destacar a nossa oferta.',
      },
      {
        id: 'a6-q3',
        kind: 'comprehension',
        question: 'De que formas principais se pode diferenciar uma empresa?',
        options: [
          { key: 'A', text: 'Pelo preço, qualidade, atendimento ou inovação.' },
          { key: 'B', text: 'Pelo atraso nas entregas e falta de resposta.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Exato! Preço, qualidade, atendimento e inovação são pilares clássicos da diferenciação.',
        explanationWrong: 'Uma empresa diferencia-se oferecendo melhor valor em preço, qualidade, atendimento ou inovação.',
      },
      {
        id: 'a6-q4',
        kind: 'comprehension',
        question: 'Copiar exatamente o que outro faz é o mesmo que inovar?',
        options: [
          { key: 'A', text: 'Não — inovar é trazer melhorias ou ideias novas.' },
          { key: 'B', text: 'Sim, copiar e inovar são exatamente iguais.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Correto! Inovar traz algo novo ou melhorado; copiar apenas repete o que já existe.',
        explanationWrong: 'Lembra-te: copiar não é inovar. Inovar significa melhorar ou criar soluções diferentes e mais úteis.',
      },
    ],
  },
];
