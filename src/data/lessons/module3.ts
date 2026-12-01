import { BusinessKidsLesson } from '../../types';

export const MODULE_3_LESSONS: BusinessKidsLesson[] = [
  {
    id: 7,
    moduleId: 3,
    moduleTitle: 'Módulo 3 — Construir uma marca',
    title: 'Criar uma marca e um logótipo',
    objective: 'Aprender a construir a identidade da empresa com nome, cores e logótipo que geram confiança e reconhecimento.',
    intro:
      'Porque é que reconheces certas empresas apenas por um desenho pequeno ou por duas cores? Porque elas construíram uma marca forte!',
    kidsFunExample:
      'Imagina duas bolachas iguais: uma num saco sem nada escrito e outra numa caixa azul brilhante com o desenho de um panda de óculos escuros chamado "PandaCroque"! Qual te apetece mais? O logótipo e as cores dão super-personalidade!',
    iconName: 'Palette',
    illustrationCaption: 'Nome, cores e logótipo unem-se para que os clientes se lembrem da tua empresa à primeira vista.',
    learningGoals: [
      'Definir o que é uma marca para além de apenas um desenho',
      'Explicar a função de um logótipo simples e memorável',
      'Perceber como as cores e os símbolos criam confiança',
    ],
    mascotTip:
      'Os melhores logótipos do mundo são tão simples que uma criança consegue desenhá-los de memória num guardanapo!',
    mascotSuccessMsg:
      'Excelente! Já sabes construir uma identidade visual que transmite confiança e personalidade.',
    explanationIntro:
      'Imagina duas garrafas de água exatamente iguais: uma sem rótulo nenhum e outra com o nome, cores limpas e um símbolo que já conheces bem. Qual te dá mais confiança? A marca faz toda a diferença.',
    explanationSections: [
      {
        id: 'a7-s1',
        heading: '1. O que é uma marca?',
        body: [
          'Uma marca é a identidade que distingue uma empresa das outras — inclui o nome, o estilo de falar, os valores, as cores e a sensação de confiança que os clientes sentem quando pensam nela.',
          'Ter identidade própria evita que a tua empresa seja confundida com todas as outras e mostra profissionalismo desde o primeiro dia.',
        ],
        glossaryTerms: [
          {
            term: 'Marca',
            meaning: 'Conjunto da identidade, nome, valores e imagem que faz uma empresa ser reconhecida e lembrada.',
          },
          {
            term: 'Logótipo',
            meaning: 'Símbolo visual (desenho e/ou letras) que representa a marca de forma rápida e clara.',
          },
        ],
        realWorldExample: {
          title: 'Como reconhecemos marcas famosas como a Nike',
          story:
            'A Nike é reconhecida em qualquer país do mundo apenas pelo seu símbolo simples em forma de asa curva. Mesmo sem ler palavras, as pessoas associam logo o símbolo a desporto, movimento e energia.',
        },
        memorizeHighlight:
          'Uma marca forte transmite confiança, tem identidade própria e ajuda os clientes a reconhecer-te num instante.',
      },
      {
        id: 'a7-s2',
        heading: '2. Cores e símbolos que comunicam',
        body: [
          'As cores não são escolhidas por acaso: o verde costuma transmitir natureza e saúde; o azul-escuro transmite confiança e seriedade; o amarelo traz alegria e energia; o roxo lembra criatividade.',
          'Escolhe 2 ou 3 cores principais e um símbolo fácil de ler tanto num cartaz grande como num ecrã pequeno de telemóvel.',
        ],
        glossaryTerms: [
          {
            term: 'Reconhecimento',
            meaning: 'Capacidade de o cliente identificar a nossa marca rapidamente entre muitas outras.',
          },
        ],
        realWorldExample: {
          title: 'A raposa Business Kids',
          story:
            'Na Business Kids, a raposa curiosa de fato representa inteligência, aprendizagem divertida e espírito empresarial jovem — tornando a marca amiga e inesquecível.',
        },
        memorizeHighlight:
          'Simplicidade + Cores consistentes + Símbolo claro = Logótipo fácil de recordar!',
      },
    ],
    finalSummary:
      'A marca é a identidade da empresa; o logótipo é o seu símbolo visual. Cores, nomes e símbolos consistentes criam reconhecimento e confiança.',
    notebook: {
      summaryPoints: [
        'Uma marca é a identidade que distingue uma empresa.',
        'O logótipo é um símbolo visual que representa a marca.',
        'As cores, os nomes e os símbolos ajudam a criar reconhecimento.',
        'Uma marca deve transmitir confiança e ter uma identidade própria.',
      ],
      definitions: [
        {
          term: 'Marca',
          definition: 'Identidade completa que distingue uma empresa e cria ligação com os clientes.',
        },
        {
          term: 'Logótipo',
          definition: 'Símbolo gráfico que representa visualmente a empresa.',
        },
        {
          term: 'Identidade Visual',
          definition: 'Conjunto coordenado de logótipo, cores e estilo usado pela empresa em todo o lado.',
        },
      ],
      keyTakeaways: [
        'Um bom logótipo funciona bem em grande e em pequeno.',
        'Coerência nas cores ajuda os clientes a lembrarem-se da marca.',
      ],
      openQuestions: [
        'O que é uma marca?',
        'Qual é a função de um logótipo?',
        'Porque são importantes as cores de uma marca?',
      ],
      tables: [
        {
          title: 'Tabela: O que Constitui uma Marca?',
          caption: 'Passa para o caderno como resumo visual:',
          headers: ['Elemento', 'Para que serve?', 'Dica de Ouro'],
          rows: [
            ['Nome', 'Identificar e chamar a empresa', 'Curto, fácil de ler e lembrar'],
            ['Logótipo', 'Símbolo visual da empresa', 'Simples (como o símbolo da Nike)'],
            ['Cores', 'Transmitir emoção e destaque', 'Usar 2 a 3 cores consistentes'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Da Identidade à Confiança',
          kind: 'branches',
          nodes: [
            { label: 'Identidade Própria', sublabel: 'Não imitar outros' },
            { label: 'Reconhecimento', sublabel: 'Lembrado num segundo', highlight: true },
            { label: 'Confiança', sublabel: 'Clientes sentem segurança' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'EcoLápis Criativo',
        sector: 'Papelaria Sustentável',
        story:
          'Escolheu o nome EcoLápis, um símbolo simples de um lápis com uma folha no topo e cores verde-folha + azul-escuro.',
        metrics: [
          { label: 'Símbolo', value: 'Lápis + Folha' },
          { label: 'Cores principais', value: 'Verde (ecologia) + Azul-escuro (confiança)' },
          { label: 'Efeito', value: 'Reconhecimento rápido na feira escolar' },
        ],
        lessonLearned: 'Quando o nome, o símbolo e as cores contam a mesma história, a marca fica memorável.',
      },
    ],
    exercises: [
      {
        id: 'a7-ex1',
        title: 'Melhora este logótipo',
        scenario:
          'O Rui criou um logótipo com 9 cores diferentes, 4 tipos de letra minúsculos e 5 desenhos misturados ao mesmo tempo.',
        question: 'Qual é o melhor conselho para tornar o logótipo mais eficaz?',
        choices: [
          {
            key: 'A',
            text: 'Simplificar para 2 ou 3 cores, um símbolo claro e nome fácil de ler.',
            isCorrect: true,
            feedback: 'Correto! Simplicidade garante que o logótipo é legível e fácil de reconhecer em qualquer lugar.',
          },
          {
            key: 'B',
            text: 'Adicionar ainda mais 6 cores neon e texto ilegível.',
            isCorrect: false,
            feedback: 'Demasiados elementos confundem os clientes e dificultam a leitura.',
          },
          {
            key: 'C',
            text: 'Usar exatamente o logótipo de outra marca muito famosa.',
            isCorrect: false,
            feedback: 'Copiar outra marca retira identidade própria e pode ser ilegal.',
          },
          {
            key: 'D',
            text: 'Mudar completamente de símbolo todas as semanas.',
            isCorrect: false,
            feedback: 'Mudar sempre impede os clientes de reconhecerem a empresa.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a7-q1',
        kind: 'definition',
        question: 'O que é uma marca?',
        options: [
          { key: 'A', text: 'A identidade que distingue uma empresa e cria confiança.' },
          { key: 'B', text: 'Apenas o recibo impresso na caixa.' },
          { key: 'C', text: 'O horário de encerramento da escola.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! A marca representa a identidade inteira da empresa.',
        explanationWrong: 'A marca é a identidade própria que distingue uma empresa e gera confiança.',
      },
      {
        id: 'a7-q2',
        kind: 'definition',
        question: 'Qual é a função principal de um logótipo?',
        options: [
          { key: 'A', text: 'Servir como símbolo visual que representa e identifica a marca.' },
          { key: 'B', text: 'Esconder o nome da empresa dos clientes.' },
          { key: 'C', text: 'Calcular o troco em moedas.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! O logótipo é o símbolo visual que torna a marca imediatamente reconhecível.',
        explanationWrong: 'O logótipo tem como função representar visualmente a marca para que seja reconhecida.',
      },
      {
        id: 'a7-q3',
        kind: 'application',
        question: 'Porque citámos o exemplo do símbolo simples da Nike na aula?',
        options: [
          { key: 'A', text: 'Porque um símbolo simples faz qualquer pessoa reconhecer logo a marca.' },
          { key: 'B', text: 'Porque todas as empresas têm de usar o mesmo símbolo.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Perfeito! A simplicidade do símbolo cria reconhecimento imediato em todo o mundo.',
        explanationWrong: 'O exemplo da Nike mostra como um logótipo simples cria reconhecimento instantâneo.',
      },
      {
        id: 'a7-q4',
        kind: 'comprehension',
        question: 'O que deve transmitir uma boa marca aos seus clientes?',
        options: [
          { key: 'A', text: 'Confiança e uma identidade própria.' },
          { key: 'B', text: 'Confusão e imitação dos concorrentes.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Excelente! Confiança e autenticidade tornam uma marca forte e duradoura.',
        explanationWrong: 'Uma marca eficaz transmite confiança e mantém uma identidade própria clara.',
      },
    ],
  },
  {
    id: 8,
    moduleId: 3,
    moduleTitle: 'Módulo 3 — Construir uma marca',
    title: 'Criar um produto ou serviço',
    objective: 'Aprender a desenvolver, testar e melhorar produtos ou serviços com qualidade antes de vender.',
    intro:
      'Depois da marca, precisamos de garantir que o que entregamos ao cliente é realmente bom! Porque ninguém volta a comprar algo que se estraga ao segundo dia.',
    kidsFunExample:
      'Se inventares uma "Capa Super-Impermeável de Caderno", atira-lhe umas gotas de água ANTES de vender à turma! Assim evitas descobrir na aula de Ciências que o caderno virou uma sopa!',
    iconName: 'Package',
    illustrationCaption: 'Testar, ouvir opiniões e melhorar o protótipo garante qualidade antes do lançamento.',
    learningGoals: [
      'Garantir que o produto ou serviço responde a uma necessidade ou desejo',
      'Compreender o que significa qualidade para o cliente',
      'Aplicar o ciclo de testar e melhorar antes de vender em massa',
    ],
    mascotTip:
      'Faz sempre um protótipo primeiro! É muito mais barato descobrir um defeito numa amostra do que em 100 unidades.',
    mascotSuccessMsg:
      'Muito bem! Qualidade e melhoria contínua são a alma de um produto inesquecível.',
    explanationIntro:
      'Já compraste alguma coisa que parecia ótima na fotografia, mas depois não funcionou bem? Quando uma empresa lança um produto sem testar primeiro, perde a confiança dos clientes.',
    explanationSections: [
      {
        id: 'a8-s1',
        heading: '1. Responder a uma necessidade e garantir qualidade',
        body: [
          'Um produto deve responder a uma necessidade prática ou a um desejo legítimo; um serviço oferece uma atividade ou solução útil.',
          'Qualidade significa que o produto ou serviço cumpre bem o que promete, é seguro, resistente e deixa o cliente satisfeito. A qualidade influencia diretamente se o cliente volta ou recomenda a empresa.',
        ],
        glossaryTerms: [
          {
            term: 'Qualidade',
            meaning: 'Capacidade de um produto ou serviço funcionar bem, durar o esperado e satisfazer o cliente.',
          },
          {
            term: 'Protótipo',
            meaning: 'Primeira versão de teste de um produto ou serviço feita para experimentar e corrigir falhas.',
          },
        ],
        realWorldExample: {
          title: 'A garrafa reutilizável que mantém a água fresca',
          story:
            'Uma empresa cria uma garrafa reutilizável isotérmica que mantém a água fria durante várias horas na escola ou no treino. O produto resolve uma necessidade real e substitui plástico descartável!',
        },
        memorizeHighlight:
          'Qualidade é cumprir bem aquilo que prometes — e isso conquista a satisfação do cliente.',
      },
      {
        id: 'a8-s2',
        heading: '2. Testar e melhorar antes de vender',
        body: [
          'Antes de produzir 50 ou 100 unidades, testa uma pequena amostra com amigos, família ou colegas: a garrafa verte água na mochila? A tampa é fácil de abrir? O texto das instruções percebe-se bem?',
          'Cada pequena correção antes do lançamento torna o produto muito mais forte.',
        ],
        realWorldExample: {
          title: 'Ajuste na tampa da garrafa',
          story:
            'Nos testes com 5 crianças, a equipa descobriu que a tampa antiga era demasiado dura de abrir. Trocaram por uma tampa de rosca ergonómica antes de começar as vendas!',
        },
        memorizeHighlight:
          'Criar → Testar → Melhorar → Vender com confiança.',
      },
    ],
    finalSummary:
      'Produtos e serviços devem responder a necessidades reais com qualidade, sendo testados e melhorados antes de chegar a todos os clientes.',
    notebook: {
      summaryPoints: [
        'Um produto deve responder a uma necessidade ou desejo.',
        'Um serviço oferece uma atividade ou solução.',
        'A qualidade influencia a satisfação dos clientes.',
        'Antes de vender, devemos testar e melhorar a nossa oferta.',
      ],
      definitions: [
        {
          term: 'Qualidade',
          definition: 'Bom funcionamento, durabilidade e cuidado que satisfazem as expectativas do cliente.',
        },
        {
          term: 'Protótipo',
          definition: 'Modelo inicial criado para testar se o produto funciona bem antes de vender.',
        },
      ],
      keyTakeaways: [
        'Testar antes de vender evita reclamações e desperdício.',
        'Clientes satisfeitos pela qualidade voltam a comprar.',
      ],
      openQuestions: [
        'O que devemos ter em conta ao criar um produto?',
        'O que significa qualidade num negócio?',
        'Dá um exemplo de um serviço inovador que gostavas de criar.',
      ],
      tables: [
        {
          title: 'Tabela de Qualidade: Produto vs. Serviço',
          caption: 'Anota os cuidados essenciais no teu caderno:',
          headers: ['Oferta', 'Objetivo principal', 'Como testar antes de vender?'],
          rows: [
            ['Produto (ex.: Garrafa)', 'Responder a necessidade/desejo', 'Verificar se não verte nem parte'],
            ['Serviço (ex.: Lavagem)', 'Prestar atividade/solução útil', 'Testar com 2 ou 3 amigos primeiro'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Ciclo da Qualidade',
          kind: 'flow',
          nodes: [
            { label: '1. Criar Protótipo', sublabel: 'Primeira amostra' },
            { label: '2. Testar', sublabel: 'Experimentar na vida real', highlight: true },
            { label: '3. Melhorar', sublabel: 'Corrigir defeitos' },
            { label: '4. Vender!', sublabel: 'Cliente satisfeito' },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'FrescaBottle',
        sector: 'Acessórios Reutilizáveis',
        story:
          'Desenvolveu uma garrafa leve em aço reciclado que mantém a água fresca por 12 horas e inclui marcador de horas para lembrar de beber água.',
        metrics: [
          { label: 'Solução prática', value: 'Água fresca todo o dia escolar' },
          { label: 'Teste realizado', value: 'Prova anti-fugas na mochila durante 1 semana' },
          { label: 'Melhoria feita', value: 'Anel de silicone para não verter' },
        ],
        lessonLearned: 'Testar o uso real no dia a dia deteta falhas que não se veem apenas no desenho.',
      },
    ],
    exercises: [
      {
        id: 'a8-ex1',
        title: 'O teste salvador',
        scenario:
          'A Beatriz preparou uma coleção de porta-chaves feitos em pasta de modelar. Antes de os vender na feira, deixou um cair no chão e partiu-se ao meio.',
        question: 'O que deve fazer a Beatriz antes de abrir as vendas?',
        choices: [
          {
            key: 'A',
            text: 'Esconder os estragados e vender rápido antes que partam na mão dos clientes.',
            isCorrect: false,
            feedback: 'Vender um produto frágil destrói a confiança dos clientes na marca.',
          },
          {
            key: 'B',
            text: 'Reforçar o material e aplicar uma camada protetora, testando novamente até ficar resistente.',
            isCorrect: true,
            feedback: 'Excelente! Testar e melhorar antes de vender garante qualidade e orgulho no produto.',
          },
          {
            key: 'C',
            text: 'Dizer aos clientes que não podem deixar cair o porta-chaves.',
            isCorrect: false,
            feedback: 'Porta-chaves caem naturalmente; o produto precisa de aguentar uso normal.',
          },
          {
            key: 'D',
            text: 'Aumentar o preço para parecer mais caro.',
            isCorrect: false,
            feedback: 'Preço alto sem qualidade só aumenta a desilusão.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a8-q1',
        kind: 'comprehension',
        question: 'O que devemos ter sempre em conta ao criar um produto?',
        options: [
          { key: 'A', text: 'Se responde a uma necessidade ou desejo real, com qualidade.' },
          { key: 'B', text: 'Apenas se tem um nome difícil de dizer.' },
          { key: 'C', text: 'Produzir logo milhares sem testar nenhum.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! O produto precisa de resolver uma necessidade ou desejo com qualidade.',
        explanationWrong: 'Um bom produto responde a uma necessidade ou desejo real e é feito com cuidado e qualidade.',
      },
      {
        id: 'a8-q2',
        kind: 'definition',
        question: 'O que significa "qualidade" num produto ou serviço?',
        options: [
          { key: 'A', text: 'Cumprir bem o que promete, durar e deixar o cliente satisfeito.' },
          { key: 'B', text: 'Ser obrigatoriamente o objeto mais caro da loja.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Exato! Qualidade mede-se pelo bom funcionamento e pela satisfação real do cliente.',
        explanationWrong: 'Qualidade significa funcionar bem, ser bem feito e deixar o cliente satisfeito com o resultado.',
      },
      {
        id: 'a8-q3',
        kind: 'comprehension',
        question: 'Porque é importante testar e melhorar a oferta antes de começar a vender?',
        options: [
          { key: 'A', text: 'Para detetar falhas cedo e entregar algo melhor aos clientes.' },
          { key: 'B', text: 'Para perder tempo e nunca abrir a empresa.' },
          { key: 'C', text: 'Para não precisar de ouvir nenhuma opinião.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Testar antes protege a reputação da marca e melhora a experiência do cliente.',
        explanationWrong: 'Testar permite corrigir falhas antes do lançamento e entregar um produto muito melhor.',
      },
      {
        id: 'a8-q4',
        kind: 'application',
        question: 'Uma garrafa reutilizável que mantém a água fresca na escola resolve uma necessidade real?',
        options: [
          { key: 'A', text: 'Sim, traz uma solução prática, saudável e durável.' },
          { key: 'B', text: 'Não, ninguém bebe água fora de casa.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Perfeito! O produto entrega praticidade e qualidade diretamente ao utilizador.',
        explanationWrong: 'Manter a água fresca numa garrafa reutilizável oferece uma solução prática muito valorizada no quotidiano.',
      },
    ],
  },
  {
    id: 9,
    moduleId: 3,
    moduleTitle: 'Módulo 3 — Construir uma marca',
    title: 'Como definir os preços?',
    objective: 'Compreender preço de venda, custos e margem de lucro bruto para tomar decisões justas e inteligentes.',
    intro:
      'Se gastares 5 € para fazer um bolo e o venderes por 4 €, estás a perder dinheiro em cada venda! Nesta aula vais dominar a matemática simples dos preços.',
    kidsFunExample:
      'Se compras cromos por 2 € e vendes ao teu amigo por 5 €, não ficas com 5 € no bolso — 2 € pagaram o cromo e os outros 3 € são o teu lucro para comprar mais cromos ou poupar!',
    iconName: 'DollarSign',
    illustrationCaption: 'Preço de venda − Custos = Margem de lucro bruto. Equilibrar valor, custos e concorrência.',
    learningGoals: [
      'Definir preço de venda, custos e margem de lucro',
      'Calcular corretamente o lucro bruto de um produto',
      'Explicar os 3 fatores para decidir preços: custos, clientes e concorrência',
    ],
    mascotTip:
      'Faz sempre a conta simples antes de pôr a etiqueta: Preço de venda menos o Custo = quanto sobra por unidade!',
    mascotSuccessMsg:
      'Módulo 3 concluído com sucesso! Ganhaste a Medalha de Construtor de Marcas e sabes calcular lucros como um profissional!',
    explanationIntro:
      'Definir um preço não é atirar um número ao ar. Se for baixo demais, não paga os materiais; se for alto demais, ninguém compra.',
    explanationSections: [
      {
        id: 'a9-s1',
        heading: '1. Preço de venda, Custos e Margem de Lucro',
        body: [
          'O preço de venda é o valor que o cliente paga na loja ou online pelo produto ou serviço.',
          'Os custos são todos os valores que a empresa gasta para produzir, embalar ou comprar o produto para vender.',
          'A margem de lucro bruto é a diferença entre o preço de venda e o custo do produto: Lucro Bruto = Preço de Venda − Custo.',
        ],
        glossaryTerms: [
          {
            term: 'Preço de venda',
            meaning: 'Montante que o cliente paga para adquirir 1 unidade do produto ou serviço.',
          },
          {
            term: 'Custos',
            meaning: 'Dinheiro gasto pela empresa em materiais, produção, transporte ou compra de mercadoria.',
          },
          {
            term: 'Margem de lucro bruto',
            meaning: 'O valor que sobra de cada venda depois de retirar o custo direto do produto (Preço − Custo).',
          },
        ],
        realWorldExample: {
          title: 'A conta da pulseira artesanal',
          story:
            'Imagina que compras ou produzes cada pulseira por 2 € (custo) e a vendes ao cliente por 5 € (preço de venda). Fazendo 5 € − 2 € = 3 € de lucro bruto por cada pulseira vendida!',
        },
        memorizeHighlight:
          'Fórmula de ouro: Preço de Venda − Custo = Lucro Bruto.',
      },
      {
        id: 'a9-s2',
        heading: '2. O que mais devemos considerar ao escolher o preço?',
        body: [
          'Além dos custos, pensa sempre em dois pontos:',
          '1) Os clientes: quanto valorizam o produto e quanto estão dispostos a pagar? 2) A concorrência: quanto cobram outras empresas por algo parecido e o que ofereces tu de diferente?',
        ],
        realWorldExample: {
          title: 'Pulseira comum vs. Pulseira com gravação',
          story:
            'Se uma loja vizinha vende pulseiras simples a 4 €, tu podes cobrar 6 € se a tua incluir embalagem presente e gravação do nome — desde que o cliente veja esse valor extra.',
        },
        memorizeHighlight:
          'Preço inteligente considera 3 coisas: Custos + Clientes + Concorrência.',
      },
    ],
    finalSummary:
      'O preço é o valor pago pelo cliente, os custos são os gastos para produzir/vender e o lucro bruto é a diferença entre os dois, ajustada ao valor percebido pelos clientes e à concorrência.',
    notebook: {
      summaryPoints: [
        'O preço é o valor que o cliente paga por um produto ou serviço.',
        'Os custos são os valores gastos para produzir ou vender.',
        'A margem de lucro corresponde à diferença entre o preço de venda e o custo total.',
        'O preço deve considerar os custos, os clientes e a concorrência.',
      ],
      definitions: [
        {
          term: 'Preço de Venda',
          definition: 'Valor cobrado ao cliente por um produto ou serviço.',
        },
        {
          term: 'Custo',
          definition: 'Valor gasto para fabricar, comprar ou preparar o produto para venda.',
        },
        {
          term: 'Lucro Bruto',
          definition: 'Diferença entre o preço de venda e o custo do produto (Preço − Custo).',
        },
      ],
      keyTakeaways: [
        'Exemplo: Custo 2 € e Preço 5 € → Lucro bruto = 3 €.',
        'Nunca definir um preço abaixo dos custos sem saber o impacto.',
      ],
      openQuestions: [
        'O que é o preço de venda?',
        'O que são custos?',
        'Se um produto custa 4 € e é vendido por 9 €, qual é o lucro bruto?',
      ],
      tables: [
        {
          title: 'Tabela de Preços, Custos e Lucro Bruto',
          caption: 'Copia estas contas para o teu caderno:',
          headers: ['Produto', 'Custo (Gasto)', 'Preço de Venda', 'Lucro Bruto (Preço − Custo)'],
          rows: [
            ['Pulseira Artesanal', '2 €', '5 €', '3 €'],
            ['Caderno Ilustrado', '4 €', '9 €', '5 €'],
            ['Sandes Saudável', '1,50 €', '3,50 €', '2,00 €'],
          ],
        },
      ],
      schemas: [
        {
          title: 'Esquema: Fórmula do Preço Justo',
          kind: 'flow',
          nodes: [
            { label: 'Preço de Venda', sublabel: 'O que o cliente paga' },
            { label: '− Custos', sublabel: 'O que gastámos' },
            { label: '= Lucro Bruto', sublabel: 'O que sobra!', highlight: true },
          ],
        },
      ],
    },
    examples: [
      {
        companyName: 'Pulseiras Sol & Mar',
        sector: 'Acessórios Artesanais',
        story:
          'Cada pulseira leva fio encerado, conta metálica e cartão de oferta, totalizando 2 € de custo. Vendendo a 5 €, sobram 3 € por venda.',
        metrics: [
          { label: 'Custo por pulseira', value: '2 €' },
          { label: 'Preço de venda', value: '5 €' },
          { label: 'Lucro bruto por unidade', value: '3 € (5 € − 2 €)' },
        ],
        lessonLearned: 'Saber exatamente o custo unitário impede vender com prejuízo.',
      },
    ],
    exercises: [
      {
        id: 'a9-ex1',
        title: 'Calcula o lucro bruto do caderno',
        scenario:
          'Cada caderno ilustrado custa 4 € a produzir (papel, capa e impressão) e a tua equipa decide vendê-lo por 9 €.',
        question: 'Qual é o lucro bruto em cada caderno vendido?',
        choices: [
          {
            key: 'A',
            text: '13 €',
            isCorrect: false,
            feedback: '13 € seria somar custo + preço (4 + 9). Para achar lucro, subtraímos o custo ao preço!',
          },
          {
            key: 'B',
            text: '5 €',
            isCorrect: true,
            feedback: 'Excelente! 9 € (preço de venda) − 4 € (custo) = 5 € de lucro bruto.',
          },
          {
            key: 'C',
            text: '4 €',
            isCorrect: false,
            feedback: '4 € é apenas o custo do caderno, não o lucro que sobra.',
          },
          {
            key: 'D',
            text: '2 €',
            isCorrect: false,
            feedback: 'Verifica a conta: 9 − 4 = 5.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'a9-q1',
        kind: 'definition',
        question: 'O que é o preço de venda?',
        options: [
          { key: 'A', text: 'O valor que o cliente paga por um produto ou serviço.' },
          { key: 'B', text: 'O dinheiro gasto pela empresa para comprar matéria-prima.' },
          { key: 'C', text: 'A quantidade de produtos no armazém.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Certo! Preço de venda é exatamente o valor pago pelo cliente.',
        explanationWrong: 'O preço de venda é o montante cobrado ao cliente pelo produto ou serviço.',
      },
      {
        id: 'a9-q2',
        kind: 'definition',
        question: 'O que são os custos de uma empresa?',
        options: [
          { key: 'A', text: 'Os valores gastos para produzir, comprar ou vender os produtos.' },
          { key: 'B', text: 'As cores escolhidas no logótipo.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Muito bem! Custos são todos os gastos necessários para produzir ou entregar a oferta.',
        explanationWrong: 'Os custos representam os valores gastos pela empresa para produzir ou vender.',
      },
      {
        id: 'a9-q3',
        kind: 'application',
        question: 'Se um produto custa 4 € a produzir e é vendido por 9 €, qual é o lucro bruto?',
        options: [
          { key: 'A', text: '3 €' },
          { key: 'B', text: '5 €' },
          { key: 'C', text: '13 €' },
        ],
        correctKey: 'B',
        explanationCorrect: 'Exato! 9 € (preço de venda) − 4 € (custo) = 5 € de lucro bruto.',
        explanationWrong: 'Calculamos o lucro bruto subtraindo o custo ao preço de venda: 9 € − 4 € = 5 €.',
      },
      {
        id: 'a9-q4',
        kind: 'comprehension',
        question: 'Que três elementos devemos considerar ao definir um preço?',
        options: [
          { key: 'A', text: 'Os custos, os clientes e a concorrência.' },
          { key: 'B', text: 'Apenas a cor da embalagem.' },
          { key: 'C', text: 'Escolher um número à sorte sem fazer contas.' },
        ],
        correctKey: 'A',
        explanationCorrect: 'Correto! Equilibrar custos, disposição do cliente e preços da concorrência dá um preço justo.',
        explanationWrong: 'Um preço bem definido tem em conta os custos da empresa, o que os clientes valorizam e a concorrência.',
      },
    ],
  },
];
