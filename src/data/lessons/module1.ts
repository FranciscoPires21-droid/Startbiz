import { BusinessKidsLesson } from '../../types';

export const MODULE_1_LESSONS: BusinessKidsLesson[] = [
  {
    id: 1,
    moduleId: 1,
    moduleTitle: 'Módulo 1 — Conhecer os negócios',
    title: 'O que é uma empresa?',
    objective: 'Compreender o que é uma empresa, a diferença entre produto e serviço e para que serve um negócio.',
    intro:
      'Todos os dias usas coisas feitas ou vendidas por empresas: a tua mochila, o pão do pequeno-almoço ou o autocarro da escola. Vamos descobrir como tudo isso funciona!',
    kidsFunExample:
      'Imagina abrir a "Fábrica Secreta de Slime Brilhante do Recreio"! O pote de slime que vendes ao teu amigo é um PRODUTO. Se cobrares 1€ para ensinar o truque de não colar na alcatifa da sala, isso é um SERVIÇO!',
    iconName: 'Building2',
    illustrationCaption: 'Da fábrica ou oficina até às mãos do cliente: como uma empresa resolve necessidades reais.',
    learningGoals: [
      'Explicar com palavras simples o que é uma empresa',
      'Distinguir claramente um produto de um serviço',
      'Perceber como as empresas ajudam pessoas e ganham receitas',
    ],
    mascotTip:
      'Olha à tua volta no quarto ou na sala de aula! Quase tudo o que vês foi criado por uma empresa para ajudar alguém.',
    mascotSuccessMsg:
      'Excelente arranque! Já sabes distinguir produtos de serviços como um verdadeiro jovem gestor.',
    explanationIntro:
      'Imagina que precisas de uma mochila nova para levar os livros à escola. Alguém teve de desenhar, produzir, transportar e colocar essa mochila numa loja para a poderes comprar. Quem organiza todo esse trabalho chama-se empresa.',
    explanationSections: [
      {
        id: 'a1-s1',
        heading: '1. O que faz uma empresa existir?',
        body: [
          'Uma empresa é uma organização criada por uma ou mais pessoas para oferecer algo útil aos outros — seja um objeto para comprar ou uma ajuda especializada.',
          'Nenhuma empresa sobrevive sem resolver uma necessidade real. Quando uma empresa ajuda bem os seus clientes, esses clientes pagam pelo que recebem, gerando receitas para pagar materiais, salários e melhorar o trabalho.',
        ],
        glossaryTerms: [
          {
            term: 'Organização',
            meaning: 'Um grupo de pessoas (ou até uma pessoa sozinha no início) que trabalha com regras, tarefas e um objetivo em comum.',
          },
          {
            term: 'Receitas',
            meaning: 'Todo o dinheiro que entra na empresa quando os clientes pagam pelos seus produtos ou serviços.',
          },
        ],
        realWorldExample: {
          title: 'A loja de mochilas do bairro',
          story:
            'Uma empresa de mochilas estuda o peso dos livros escolares, escolhe tecidos resistentes e vende mochilas confortáveis a estudantes e famílias. O cliente ganha conforto e a empresa ganha receitas para continuar a criar novos modelos.',
        },
        memorizeHighlight:
          'Uma empresa existe para resolver necessidades de clientes através de produtos ou serviços e gerar receitas sustentáveis.',
      },
      {
        id: 'a1-s2',
        heading: '2. Produto vs. Serviço: qual é a diferença?',
        body: [
          'Um produto é algo físico ou digital que podes guardar, usar ou levar contigo: uma mochila, uns ténis, um caderno, uma garrafa de água ou até um jogo.',
          'Um serviço é uma atividade ou trabalho que alguém faz para te ajudar, sem que leves um objeto físico para casa: cortar o cabelo, dar uma aula de música, reparar uma bicicleta ou entregar uma encomenda.',
        ],
        glossaryTerms: [
          {
            term: 'Produto',
            meaning: 'Um bem que se pode adquirir e utilizar, como uma mochila, uma bola ou um livro.',
          },
          {
            term: 'Serviço',
            meaning: 'Uma ação ou trabalho prestado a alguém, como explicar Matemática, limpar jardins ou consertar bicicletas.',
          },
        ],
        realWorldExample: {
          title: 'Comprar a bicicleta vs. Arranjar o travão',
          story:
            'Quando compras uma bicicleta nova numa loja, estás a adquirir um produto. Quando vais à oficina para o mecânico afinar os travões e encher os pneus, estás a pagar por um serviço.',
        },
        memorizeHighlight:
          'Produto = algo que compras e utilizas (ex.: mochila). Serviço = atividade feita para te ajudar (ex.: reparação ou aula).',
      },
    ],
    finalSummary:
      'Uma empresa é uma organização que vende produtos (objetos que usas) ou serviços (atividades que ajudam pessoas) para satisfazer necessidades dos clientes e obter receitas.',
    notebook: {
      summaryPoints: [
        'Uma empresa é uma organização que oferece produtos ou serviços.',
        'Um produto é algo que podemos comprar e utilizar.',
        'Um serviço é uma atividade realizada para ajudar alguém.',
        'As empresas procuram satisfazer necessidades dos clientes e obter receitas.',
      ],
      definitions: [
        {
          term: 'Empresa',
          definition: 'Organização que produz ou vende produtos e serviços para responder a necessidades de clientes.',
        },
        {
          term: 'Produto',
          definition: 'Algo concreto que o cliente compra e utiliza (ex.: mochila, caderno, garrafa).',
        },
        {
          term: 'Serviço',
          definition: 'Atividade feita para ajudar outra pessoa (ex.: aulas, entregas, reparações).',
        },
        {
          term: 'Receita',
          definition: 'Valor em dinheiro recebido pela empresa através das suas vendas.',
        },
      ],
      keyTakeaways: [
        'Toda a empresa bem-sucedida resolve uma necessidade real.',
        'Algumas empresas vendem apenas produtos, outras apenas serviços e muitas combinam os dois.',
      ],
      openQuestions: [
        'O que é uma empresa?',
        'Qual é a diferença entre um produto e um serviço?',
        'Dá dois exemplos de empresas que conheces e diz se vendem produtos ou serviços.',
      ],
      tables: [
        {
          title: 'Tabela para o Caderno: Produto vs. Serviço',
          caption: 'Copia esta tabela para nunca mais confundires!',
          headers: ['Tipo', 'O que é?', 'Exemplos do dia a dia'],
          rows: [
            ['Produto', 'Objeto que compras, tocas e levas contigo', 'Mochila, caderno, bicicleta, sumo'],
            ['Serviço', 'Ajuda ou trabalho feito para ti', 'Cortar cabelo, aula de música, reparar travões'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Como funciona uma Empresa',
          subtitle: 'Copia as caixas e setas para o teu caderno:',
          kind: 'flow',
          nodes: [
            { label: '1. Necessidade', sublabel: 'Alguém precisa de ajuda ou objeto' },
            { label: '2. Empresa', sublabel: 'Cria Produto ou Serviço', highlight: true },
            { label: '3. Cliente Feliz', sublabel: 'Resolve o problema' },
            { label: '4. Receita', sublabel: 'Dinheiro entra para continuar' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'Mochilas Escolares Estrela',
        sector: 'Produtos Escolares',
        story:
          'Esta empresa cria mochilas leves com compartimentos para garrafa e estojo. Os pais compram porque protegem as costas das crianças.',
        metrics: [
          { label: 'Tipo de oferta', value: 'Produto físico' },
          { label: 'Necessidade resolvida', value: 'Transportar material com conforto' },
          { label: 'Exemplo de receita', value: 'Venda de 20 mochilas num mês' },
        ],
        lessonLearned: 'Um produto só vende bem quando facilita a vida de quem o utiliza.',
      },
      {
        companyName: 'Oficina Roda Rápida',
        sector: 'Serviços de Mobilidade',
        story:
          'Em vez de fabricar bicicletas, esta empresa ajuda quem já tem bicicleta a afinar travões, trocar correntes e lubrificar rodas.',
        metrics: [
          { label: 'Tipo de oferta', value: 'Serviço técnico' },
          { label: 'O que o cliente recebe', value: 'Bicicleta segura e pronta a andar' },
          { label: 'Complemento possível', value: 'Vender capacetes (produto) na loja' },
        ],
        lessonLearned: 'Muitas empresas combinam serviços especializados com produtos úteis.',
      },
    ],
    exercises: [
      {
        id: 'a1-ex1',
        title: 'Classifica o negócio certo',
        scenario:
          'A Inês abriu um pequeno negócio ao fim de semana chamado "Patinhas Limpas", onde dá banho e escova o pelo aos cães dos vizinhos.',
        question: 'O que oferece principalmente a empresa "Patinhas Limpas"?',
        choices: [
          {
            key: 'A',
            text: 'Um produto físico fabricado em série.',
            isCorrect: false,
            feedback: 'Os vizinhos não compram um objeto para levar; a Inês realiza uma tarefa de cuidado.',
          },
          {
            key: 'B',
            text: 'Um serviço de cuidado e higiene animal.',
            isCorrect: true,
            feedback: 'Correto! Dar banho e escovar cães é uma atividade prestada para ajudar os donos.',
          },
          {
            key: 'C',
            text: 'Um passatempo sem qualquer organização.',
            isCorrect: false,
            feedback: 'Como ajuda clientes em troca de pagamento organizado, funciona como um serviço empresarial.',
          },
          {
            key: 'D',
            text: 'Uma fábrica de brinquedos.',
            isCorrect: false,
            feedback: 'Não há produção de brinquedos neste cenário, apenas cuidado animal.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a1-q1',
        kind: 'definition',
        question: 'O que é uma empresa?',
        options: [
          { key: 'A', text: 'Um grupo de amigos a jogar futebol só por diversão.' },
          { key: 'B', text: 'Uma organização que oferece produtos ou serviços para ajudar clientes e obter receitas.' },
          { key: 'C', text: 'Um edifício vazio sem ninguém lá dentro.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Certo! Uma empresa organiza trabalho para oferecer produtos ou serviços úteis aos clientes e gerar receitas.',
        explanationWrong: 'A resposta correta é B: uma empresa é uma organização que oferece produtos ou serviços para satisfazer necessidades dos clientes e obter receitas.',
      },
      {
        id: 'a1-q2',
        kind: 'definition',
        question: 'Qual destes exemplos é um PRODUTO?',
        options: [
          { key: 'A', text: 'Uma aula particular de guitarra.' },
          { key: 'B', text: 'Uma mochila escolar que compras e levas para casa.' },
          { key: 'C', text: 'Cortar o cabelo no cabeleireiro.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Muito bem! A mochila é um bem físico que compras, guardas e utilizas.',
        explanationWrong: 'A opção B é a única que representa um objeto físico utilizável (produto). Aulas e cortes de cabelo são serviços.',
      },
      {
        id: 'a1-q3',
        kind: 'application',
        question: 'O Tomás abriu um espaço onde conserta ecrãs partidos de tablets. Isto é um produto ou um serviço?',
        options: [
          { key: 'A', text: 'É um Serviço técnico de reparação.' },
          { key: 'B', text: 'É um Produto fabricado numa fábrica.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Perfeito! Reparar equipamentos dos clientes é um serviço útil e muito procurado.',
        explanationWrong: 'Como o Tomás presta uma ajuda/trabalho no tablet que já é do cliente, trata-se de um Serviço.',
      },
      {
        id: 'a1-q4',
        kind: 'comprehension',
        question: 'Porque é que uma empresa precisa de gerar receitas?',
        options: [
          { key: 'A', text: 'Para pagar os materiais, melhorar o trabalho e continuar a ajudar clientes.' },
          { key: 'B', text: 'Para nunca precisar de falar com ninguém.' },
          { key: 'C', text: 'Porque os clientes não gostam de qualidade.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Excelente! As receitas pagam materiais, equipa e permitem que a empresa continue ativa.',
        explanationWrong: 'Sem receitas a entrar, nenhuma empresa consegue pagar os materiais e o trabalho necessários para continuar.',
      },
    ],
  },
  {
    id: 2,
    moduleId: 1,
    moduleTitle: 'Módulo 1 — Conhecer os negócios',
    title: 'O que é ser empreendedor?',
    objective: 'Conhecer o papel do empreendedor e as qualidades essenciais para transformar ideias em ação.',
    intro:
      'Ser empreendedor não é esperar que as coisas aconteçam: é olhar para um desafio com curiosidade e ter coragem de construir uma solução útil.',
    kidsFunExample:
      'Imagina que o teu cão comeu outra vez as folhas dos apontamentos! Em vez de chorar, crias cadernos digitais à prova de dentadas de cão para a turma toda. Isso é ser empreendedor!',
    iconName: 'Rocket',
    illustrationCaption: 'Criatividade, responsabilidade e persistência transformam uma boa ideia num projeto real.',
    learningGoals: [
      'Definir o que faz uma pessoa empreendedora',
      'Identificar 3 qualidades chave: criatividade, responsabilidade e persistência',
      'Reconhecer atitudes empreendedoras na escola e no dia a dia',
    ],
    mascotTip:
      'Um bom empreendedor não tem medo de errar na primeira tentativa — aprende rápido e melhora na segunda!',
    mascotSuccessMsg:
      'Boa! Descobriste que o verdadeiro espírito empreendedor nasce da iniciativa e da responsabilidade.',
    explanationIntro:
      'Já alguma vez olhaste para algo difícil na escola ou em casa e pensaste "eu conseguia fazer isto de forma mais fácil"? Esse pensamento é o primeiro passo de quem empreende.',
    explanationSections: [
      {
        id: 'a2-s1',
        heading: '1. Quem é um empreendedor?',
        body: [
          'Um empreendedor é alguém que observa o mundo com atenção, identifica oportunidades e transforma ideias em soluções reais ou negócios.',
          'Empreender não serve apenas para grandes empresários. Um estudante que organiza um projeto útil para ajudar colegas ou criar algo novo já está a praticar empreendedorismo.',
        ],
        glossaryTerms: [
          {
            term: 'Empreender',
            meaning: 'Tomar a iniciativa de resolver um problema através de ideias novas e trabalho organizado.',
          },
          {
            term: 'Iniciativa',
            meaning: 'Dar o primeiro passo para fazer algo acontecer sem ficar à espera que outros mandem.',
          },
        ],
        realWorldExample: {
          title: 'A aplicação de apontamentos na escola',
          story:
            'Se reparares que os alunos da tua turma perdem folhas de apontamentos antes dos testes e criares um caderno digital ou aplicação simples para organizar tudo por disciplina, estás a pensar como um empreendedor.',
        },
        memorizeHighlight:
          'Ser empreendedor significa identificar oportunidades e agir para transformar ideias em soluções concretas.',
      },
      {
        id: 'a2-s2',
        heading: '2. Os três superpoderes do empreendedor',
        body: [
          '1) Criatividade: pensar em formas diferentes e melhores de fazer as coisas, em vez de copiar exatamente o que já existe.',
          '2) Responsabilidade: cumprir horários, respeitar colegas e clientes, entregar o que prometeste e cuidar bem do dinheiro.',
          '3) Persistência: continuar a tentar e melhorar mesmo quando surgem dificuldades ou algo não sai perfeito à primeira.',
        ],
        glossaryTerms: [
          {
            term: 'Persistência',
            meaning: 'Não desistir no primeiro obstáculo; aprender com os erros e ajustar a solução até funcionar.',
          },
        ],
        realWorldExample: {
          title: 'O primeiro protótipo nem sempre é o final',
          story:
            'Quem cria limonada para vender numa feira de escola pode descobrir que está demasiado azeda no primeiro copo. Com persistência e responsabilidade, ajusta a receita em vez de fechar a banca!',
        },
        memorizeHighlight:
          'Criatividade para imaginar, Responsabilidade para cumprir, Persistência para superar obstáculos.',
      },
    ],
    finalSummary:
      'Um empreendedor identifica oportunidades e transforma ideias em negócios úteis usando criatividade, responsabilidade e persistência.',
    notebook: {
      summaryPoints: [
        'Um empreendedor é alguém que identifica oportunidades e transforma ideias em negócios.',
        'Um empreendedor precisa de criatividade, responsabilidade e persistência.',
        'Empreender significa resolver problemas através de ideias e soluções.',
      ],
      definitions: [
        {
          term: 'Empreendedor',
          definition: 'Pessoa que identifica oportunidades, cria soluções e assume a responsabilidade de pôr uma ideia em prática.',
        },
        {
          term: 'Criatividade',
          definition: 'Capacidade de imaginar ideias novas ou melhorar soluções existentes.',
        },
        {
          term: 'Responsabilidade',
          definition: 'Cumprir compromissos com seriedade, honestidade e respeito pelos outros.',
        },
        {
          term: 'Persistência',
          definition: 'Continuar focado e aprender com os erros quando surgem dificuldades.',
        },
      ],
      keyTakeaways: [
        'Qualquer jovem pode treinar o pensamento empreendedor no dia a dia.',
        'Uma ideia só ganha valor quando sai do papel e resolve um problema real.',
      ],
      openQuestions: [
        'O que é um empreendedor?',
        'Indica três características de um bom empreendedor.',
        'Porque é importante ter criatividade num negócio?',
      ],
      tables: [
        {
          title: 'Tabela dos 3 Superpoderes do Empreendedor',
          caption: 'Passa esta tabela para o teu caderno:',
          headers: ['Qualidade', 'O que significa?', 'Exemplo na prática'],
          rows: [
            ['Criatividade', 'Imaginar ideias novas e originais', 'Inventar sabores diferentes de limonada'],
            ['Responsabilidade', 'Cumprir combinados e prazos', 'Entregar a encomenda na hora certa'],
            ['Persistência', 'Não desistir no primeiro erro', 'Melhorar a receita se sair azeda'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Do Pensamento à Ação',
          kind: 'flow',
          nodes: [
            { label: 'Olhar Atento', sublabel: 'Reparar num desafio' },
            { label: 'Ideia Criativa', sublabel: 'Pensar numa solução', highlight: true },
            { label: 'Ação Responsável', sublabel: 'Testar e persistir' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'NotasFáceis Escolar',
        sector: 'Educação & Tecnologia',
        story:
          'Um grupo de jovens reparou que muitos colegas faltavam por doença e perdiam os resumos das aulas. Organizaram resumos claros e ilustrados por disciplina.',
        metrics: [
          { label: 'Problema resolvido', value: 'Matéria perdida nas faltas' },
          { label: 'Qualidade chave', value: 'Criatividade + Organização' },
          { label: 'Resultado', value: 'Colegas mais preparados para os testes' },
        ],
        lessonLearned: 'Muitas grandes ideias começam por resolver uma dificuldade simples à nossa volta.',
      },
    ],
    exercises: [
      {
        id: 'a2-ex1',
        title: 'Decisão de um empreendedor',
        scenario:
          'O Diogo fez 10 marcadores de livros artesanais para vender na feira escolar, mas no primeiro dia choveu e quase ninguém apareceu.',
        question: 'Qual é a atitude mais empreendedora perante este imprevisto?',
        choices: [
          {
            key: 'A',
            text: 'Deitar os marcadores fora e prometer nunca mais tentar criar nada.',
            isCorrect: false,
            feedback: 'Desistir à primeira dificuldade impede o negócio de aprender e crescer.',
          },
          {
            key: 'B',
            text: 'Adaptar o plano: proteger os marcadores, fotografá-los e partilhar com famílias e leitores noutra data.',
            isCorrect: true,
            feedback: 'Isso mesmo! Persistência e criatividade permitem encontrar um novo caminho.',
          },
          {
            key: 'C',
            text: 'Culpar os colegas por não terem comprado à chuva.',
            isCorrect: false,
            feedback: 'Responsabilidade significa procurar soluções, não culpar os outros.',
          },
          {
            key: 'D',
            text: 'Subir o preço para o triplo sem explicar o motivo.',
            isCorrect: false,
            feedback: 'Aumentar preços sem mais valor afasta os clientes.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a2-q1',
        kind: 'definition',
        question: 'O que melhor define um empreendedor?',
        options: [
          { key: 'A', text: 'Alguém que só segue ordens sem dar ideias.' },
          { key: 'B', text: 'Alguém que identifica oportunidades e transforma ideias em soluções ou negócios.' },
          { key: 'C', text: 'Alguém que nunca comete erros.' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Exato! O empreendedor vê oportunidades e age para transformar ideias em realidade.',
        explanationWrong: 'Um empreendedor é quem identifica oportunidades e transforma ideias em negócios e soluções úteis.',
      },
      {
        id: 'a2-q2',
        kind: 'comprehension',
        question: 'Quais destas três qualidades são essenciais num bom empreendedor?',
        options: [
          { key: 'A', text: 'Criatividade, responsabilidade e persistência.' },
          { key: 'B', text: 'Impaciência, segredo e teimosia.' },
          { key: 'C', text: 'Desorganização, pressa e desistir cedo.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Criatividade, responsabilidade e persistência formam a base de quem empreende.',
        explanationWrong: 'As qualidades essenciais aprendidas na aula são criatividade, responsabilidade e persistência.',
      },
      {
        id: 'a2-q3',
        kind: 'comprehension',
        question: 'Porque é que a criatividade é tão importante ao empreender?',
        options: [
          { key: 'A', text: 'Porque ajuda a criar soluções originais e melhorar o que já existe.' },
          { key: 'B', text: 'Porque substitui totalmente o trabalho e a organização.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Correto! A criatividade gera soluções novas, mais simples ou mais interessantes para os clientes.',
        explanationWrong: 'A criatividade ajuda o empreendedor a pensar em soluções novas e melhores para resolver problemas reais.',
      },
      {
        id: 'a2-q4',
        kind: 'application',
        question: 'Se criares uma app simples para ajudar colegas a organizar apontamentos perdidos, estás a pensar como um empreendedor?',
        options: [
          { key: 'A', text: 'Sim, porque detetei um problema e agi para o resolver.' },
          { key: 'B', text: 'Não, porque empreendedores só vendem coisas em fábricas.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! Detetar uma dificuldade do quotidiano e criar uma solução prática é pura atitude empreendedora.',
        explanationWrong: 'Identificar um problema real dos colegas e desenvolver uma solução para ajudar é pensar como um empreendedor.',
      },
    ],
  },
  {
    id: 3,
    moduleId: 1,
    moduleTitle: 'Módulo 1 — Conhecer os negócios',
    title: 'Problemas e oportunidades',
    objective: 'Aprender a observar o quotidiano para descobrir problemas reais e transformá-los em oportunidades de negócio.',
    intro:
      'Por trás de quase toda a grande empresa existe uma pequena frase: "Que chato! Porque é que ninguém resolveu isto ainda?". Hoje vais treinar esse olhar!',
    kidsFunExample:
      'Toda a gente perde a borracha na mochila e fica 10 minutos a escavar como um pirata! E se inventasses uma borracha com mola elástica presa ao estojo? Problema chato = Ideia genial!',
    iconName: 'Lightbulb',
    illustrationCaption: 'Onde muitos veem apenas uma chatice do dia a dia, o empreendedor descobre uma oportunidade.',
    learningGoals: [
      'Compreender o que é uma oportunidade de negócio',
      'Explicar como um problema quotidiano origina uma empresa',
      'Identificar oportunidades reais na tua escola ou comunidade',
    ],
    mascotTip:
      'Sempre que ouvires alguém queixar-se de que algo é lento, confuso ou difícil, toma nota! Pode estar aí uma grande ideia.',
    mascotSuccessMsg:
      'Fantástico! Concluíste o Módulo 1 e ganhaste a tua primeira medalha de Explorador de Negócios!',
    explanationIntro:
      'Quando está a chover e te esqueces do guarda-chuva, tens um problema. Se alguém cria pontos de aluguer de guarda-chuvas junto ao metro, transformou esse problema numa oportunidade.',
    explanationSections: [
      {
        id: 'a3-s1',
        heading: '1. O que é uma oportunidade de negócio?',
        body: [
          'Uma oportunidade de negócio acontece quando existe um problema ou uma necessidade que ainda não está bem resolvida e tu consegues oferecer uma solução útil que as pessoas valorizam.',
          'Não precisas de inventar naves espaciais! Os melhores negócios nascem de situações simples do quotidiano: falta de tempo, dificuldade em estudar, desorganização ou procura por opções mais saudáveis.',
        ],
        glossaryTerms: [
          {
            term: 'Oportunidade de negócio',
            meaning: 'Momento ou situação favorável em que uma empresa pode resolver uma necessidade real dos clientes.',
          },
          {
            term: 'Quotidiano',
            meaning: 'As situações comuns que acontecem todos os dias em casa, na escola, na rua ou no trabalho.',
          },
        ],
        realWorldExample: {
          title: 'Explicações simples de Matemática',
          story:
            'Imagina que muitos estudantes têm dificuldade em perceber equações porque os manuais usam linguagem complicada. Criar uma plataforma com vídeos curtos e exemplos fáceis transforma uma dor real numa excelente oportunidade.',
        },
        memorizeHighlight:
          'Quanto melhor uma empresa resolve um problema real, mais útil e valiosa se torna para os clientes.',
      },
      {
        id: 'a3-s2',
        heading: '2. Como transformar um problema em solução?',
        body: [
          'Usa o método dos 3 passos: Primeiro, observa quem tem o problema. Segundo, pergunta porque acontece. Terceiro, imagina a forma mais simples de o resolver.',
          'Se a solução poupar tempo, evitar chatices ou trazer alegria às pessoas, acabaste de encontrar uma oportunidade promissora.',
        ],
        realWorldExample: {
          title: 'Lanches saudáveis na escola',
          story:
            'Se muitos pais não têm tempo de manhã para preparar fruta cortada e snacks nutritivos, uma pequena empresa pode preparar caixinhas frescas prontas a levar na mochila.',
        },
        memorizeHighlight:
          'Problema bem compreendido = metade da solução encontrada!',
      },
    ],
    finalSummary:
      'As oportunidades de negócio nascem de problemas ou necessidades do quotidiano. Quanto melhor a tua solução resolver o problema, mais útil será a empresa.',
    notebook: {
      summaryPoints: [
        'Uma oportunidade de negócio pode surgir de um problema ou necessidade.',
        'Os negócios podem nascer de situações do quotidiano.',
        'Quanto melhor uma empresa resolver um problema, mais útil poderá ser para os seus clientes.',
      ],
      definitions: [
        {
          term: 'Oportunidade de Negócio',
          definition: 'Uma necessidade ou problema real que pode ser resolvido com um produto ou serviço útil.',
        },
        {
          term: 'Necessidade do Cliente',
          definition: 'Aquilo de que o cliente precisa para resolver uma dificuldade ou melhorar o seu dia.',
        },
      ],
      keyTakeaways: [
        'Ouvir as queixas e dificuldades das pessoas ajuda a descobrir oportunidades.',
        'Uma boa oportunidade combina um problema real com uma solução prática.',
      ],
      openQuestions: [
        'O que é uma oportunidade de negócio?',
        'Como pode um problema transformar-se num negócio?',
        'Identifica um problema do teu dia a dia que poderia ser resolvido por uma empresa.',
      ],
      tables: [
        {
          title: 'Tabela: Problema Real ➔ Oportunidade de Negócio',
          caption: 'Copia para o caderno estes exemplos de como os problemas geram ideias:',
          headers: ['Problema no dia a dia', 'Quem sofre com isso?', 'Oportunidade de solução'],
          rows: [
            ['Dificuldade em estudar Matemática', 'Estudantes antes dos testes', 'Explicações fáceis com exemplos curtos'],
            ['Falta de tempo de manhã', 'Pais e alunos apressados', 'Caixinhas de fruta fresca pronta a levar'],
            ['Pneus vazios no parque', 'Famílias em bicicletas', 'Estação rápida de ar e guarda-capacetes'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: O Caminho da Oportunidade',
          kind: 'flow',
          nodes: [
            { label: 'Queixa / Problema', sublabel: '"Isto é difícil ou lento"' },
            { label: 'Porquê?', sublabel: 'Perceber a causa real' },
            { label: 'Oportunidade', sublabel: 'Solução prática e útil', highlight: true },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'MatFácil Digital',
        sector: 'Apoio Escolar',
        story:
          'Muitos alunos ficavam nervosos antes dos testes de Matemática por não perceberem os enunciados longos. A MatFácil criou fichas passo a passo com animações curtas.',
        metrics: [
          { label: 'Problema detetado', value: 'Dificuldade em estudar Matemática' },
          { label: 'Solução criada', value: 'Explicações curtas e claras' },
          { label: 'Benefício para o cliente', value: 'Mais confiança e melhores notas' },
        ],
        lessonLearned: 'Explicar algo difícil de forma simples cria um enorme valor para quem aprende.',
      },
    ],
    exercises: [
      {
        id: 'a3-ex1',
        title: 'Detetive de oportunidades',
        scenario:
          'No parque da tua cidade, muitas famílias levam bicicletas e trotinetes, mas não há onde encher os pneus nem guardar os capacetes enquanto lancham.',
        question: 'Qual destas ideias aproveita melhor este problema como oportunidade?',
        choices: [
          {
            key: 'A',
            text: 'Proibir bicicletas no parque para ninguém ter pneus vazios.',
            isCorrect: false,
            feedback: 'Proibir não ajuda os utilizadores nem cria qualquer valor.',
          },
          {
            key: 'B',
            text: 'Criar uma pequena estação de apoio com bomba de ar, cacifos seguros para capacetes e venda de água.',
            isCorrect: true,
            feedback: 'Excelente! Resolve duas dificuldades reais exatamente onde as famílias estão.',
          },
          {
            key: 'C',
            text: 'Vender casacos de inverno pesados no meio do verão.',
            isCorrect: false,
            feedback: 'Não responde à necessidade observada no parque.',
          },
          {
            key: 'D',
            text: 'Esperar que os pneus se encham sozinhos.',
            isCorrect: false,
            feedback: 'Um empreendedor cria soluções práticas em vez de esperar.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a3-q1',
        kind: 'definition',
        question: 'O que é uma oportunidade de negócio?',
        options: [
          { key: 'A', text: 'Um problema ou necessidade que podemos resolver de forma útil.' },
          { key: 'B', text: 'Um sorteio em que não é preciso trabalhar.' },
          { key: 'C', text: 'Vender algo de que ninguém precisa.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Exato! Quando encontras uma necessidade real e ofereces uma boa solução, tens uma oportunidade de negócio.',
        explanationWrong: 'Uma oportunidade de negócio nasce quando identificamos um problema ou necessidade que podemos resolver de forma útil.',
      },
      {
        id: 'a3-q2',
        kind: 'comprehension',
        question: 'De onde podem surgir muitas ideias de negócios de sucesso?',
        options: [
          { key: 'A', text: 'De situações simples e problemas do quotidiano.' },
          { key: 'B', text: 'Apenas de laboratórios secretos de outro planeta.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! Muitos grandes projetos começaram por resolver dificuldades comuns do dia a dia.',
        explanationWrong: 'Os negócios nascem frequentemente de situações quotidianas que observamos à nossa volta.',
      },
      {
        id: 'a3-q3',
        kind: 'application',
        question: 'Muitos colegas não encontram explicações fáceis de Matemática. Que oportunidade existe aqui?',
        options: [
          { key: 'A', text: 'Criar uma plataforma ou serviço com explicações simples e exemplos práticos.' },
          { key: 'B', text: 'Esconder os cadernos para ninguém estudar.' },
          { key: 'C', text: 'Abrir uma loja de bolas dentro da biblioteca.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Responder diretamente à dificuldade de aprendizagem transforma o problema numa solução valiosa.',
        explanationWrong: 'Oferecer explicações simples e acessíveis responde exatamente ao problema identificado pelos alunos.',
      },
      {
        id: 'a3-q4',
        kind: 'comprehension',
        question: 'O que acontece quando uma empresa resolve um problema muito melhor do que outras opções?',
        options: [
          { key: 'A', text: 'Os clientes ficam mais satisfeitos e a empresa torna-se mais útil.' },
          { key: 'B', text: 'Os clientes desaparecem imediatamente.' },
          { key: 'C', text: 'O produto perde toda a utilidade.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Isso mesmo! Quanto melhor resolves o problema, mais útil e recomendada é a tua empresa.',
        explanationWrong: 'Resolver bem o problema aumenta a utilidade para o cliente e a confiança na empresa.',
      },
    ],
  },
];
