import { CalendarTargetView, CalendarTaskId } from '../types';

export interface KidsToolGuidance {
  title: string;
  simpleExplanation: string;
  funnyExample: string;
  quickStep: string;
}

export const KIDS_HOME_GUIDE = {
  welcomeTitle: 'Bem-vindo ao Quartel-General do Jovem Empreendedor!',
  welcomeSubtitle:
    'Aqui vês tudo o que a tua empresa está a fazer, o que falta construir e quanto dinheiro já entrou. Pensa nisto como o painel de controlo da tua nave espacial de negócios!',
  funnyExample:
    'Exemplo divertido: Se abrisses uma fábrica de "Gelados que Não Derretem ao Sol", o teu painel mostrava: quantos gelados já planeaste, quanto custam os ingredientes e qual é a próxima missão do dia!',
  sections: {
    progress:
      'Mostra quantas peças do puzzle da tua empresa já montaste. Quanto mais perto de 100%, mais pronta está a tua empresa!',
    whatToDoNow:
      'A nossa lista mágica de "Próximo Passo"! Clica em Abrir para ir direto ao trabalho sem confusões.',
    finances:
      'Dinheiro que entra nas vendas (Receitas, ex.: 10 pulseiras a 2€ = 20€) menos o que gastas em materiais (Despesas, ex.: 8€). O que sobra é o teu Lucro!',
    calendar:
      'Estes são os blocos de missão que arrastaste para a semana! Clica em qualquer bloco para abrir a ferramenta certa e trabalhar nele.',
    objectives:
      'Metas simples da semana — como "Fazer 3 novos clientes" ou "Desenhar o logótipo" — para avançares um pouco todos os dias.',
    alerts:
      'Avisos importantes! Por exemplo: se o stock estiver a acabar ou se ainda falta escolher o nome da empresa.',
  },
};

export const KIDS_CALENDAR_GUIDE = {
  bannerTitle: 'Como funciona o Calendário dos Jovens Empreendedores?',
  bannerExplanation:
    'Imagina que a tua empresa é uma equipa de super-heróis! Cada dia da semana (de Segunda a Domingo) tem horas disponíveis. Arrasta os blocos da direita para os quadrados em branco da tabela para decidir em que dia e hora vais trabalhar em cada parte da tua empresa!',
  bannerFunnyExample:
    'Exemplo engraçado: Na Segunda às 10:00 pões "Identidade da Marca" para inventar um nome épico como "Tostas Cósmicas"; na Quarta às 16:00 pões "Gerir Dinheiro" para garantir que o queijo não custa mais caro do que a tosta!',
  mandatoryHelp:
    'Estes 6 blocos são os "ingredientes secretos" obrigatórios que toda a empresa precisa pelo menos uma vez na semana. Quando colocares os 6 na tabela, já podes ir para o Menu Inicial!',
  paletteExamples: {
    company_identity:
      'Ex. divertido: Decidir que vendes "Casotas Impermeáveis para Cães Friorentos"!',
    brand_identity:
      'Ex. divertido: Inventar o nome "AuAu Quentinho", escolher amarelo-sol e desenhar uma patinha!',
    manage_money:
      'Ex. divertido: Se a farinha custa 2€ e vendes 10 bolinhos a 1€, ganhas 10€ − 2€ = 8€ de lucro!',
    manage_stock:
      'Ex. divertido: Contar quantos limões e copos tens antes do recreio para não faltar a ninguém!',
    clients:
      'Ex. divertido: Anotar que o João gosta sem gelo e a Maria adora morango para os surpreenderes!',
    marketing:
      'Ex. divertido: Cartaz colorido a dizer "Sumo Fresco Hoje às 15h — Prova Grátis!"',
    team:
      'Ex. divertido: Combinar quem faz os desenhos, quem embrulha e quem faz as contas!',
    audit_test:
      'Ex. divertido: Teste de detetive antes de abrir a loja para ver se não falta nada!',
    business_plan:
      'Ex. divertido: O mapa do tesouro com tudo escrito para mostrares aos pais e professores!',
    presentation:
      'Ex. divertido: Slides prontos para apresentares a tua empresa em 2 minutos como um campeão!',
  } as Record<CalendarTaskId, string>,
};

export const KIDS_TOOL_GUIDES: Record<CalendarTargetView, KidsToolGuidance> = {
  idea: {
    title: 'Identidade da Empresa (Quem somos e o que fazemos?)',
    simpleExplanation:
      'Aqui defines o básico do teu negócio: qual é o nome da empresa, o que vendes (produto ou serviço) e que problema ajudas a resolver.',
    funnyExample:
      'Exemplo engraçado: "Socorro das Meias Perdidas" — uma empresa que junta pares de meias solteiras e vende etiquetas engraçadas para ninguém ir à escola com uma meia verde e outra às bolinhas!',
    quickStep: 'Preenche o nome, descreve o problema que resolves e guarda as alterações.',
  },
  brand: {
    title: 'Identidade da Marca (Logótipo, Cores e Slogan)',
    simpleExplanation:
      'A marca é a cara e a personalidade da tua empresa! Escolhes as cores oficiais, uma frase curta fácil de decorar (slogan) e desenhas o teu logótipo.',
    funnyExample:
      'Exemplo engraçado: Para uma loja de limonada chamada "Limão Turbo", escolhes amarelo brilhante, um limão de óculos de sol e o slogan: "Mais rápido que o calor!"',
    quickStep: 'Escolhe as cores, escreve um slogan curto e experimenta o logótipo.',
  },
  finances: {
    title: 'Gerir Dinheiro (Receitas, Despesas e Lucro)',
    simpleExplanation:
      'Aqui controlas cada euro que entra das vendas (Receitas) e cada euro que gastas em materiais (Despesas). Se entrar mais do que sai, tens Lucro!',
    funnyExample:
      'Exemplo engraçado: Compraste 5€ de berlindes especiais e 1€ de saquinhos (Despesa = 6€). Vendeste tudo por 14€ (Receita = 14€). Lucro = 8€ diretos para o teu mealheiro!',
    quickStep: 'Define primeiro o preço e os custos, ou regista uma venda real.',
  },
  produtos: {
    title: 'Gerir Stock (O que tens guardado para vender)',
    simpleExplanation:
      'Stock é a contagem exata dos produtos e materiais que tens na prateleira. Saber o stock evita prometer algo a um cliente quando já acabou!',
    funnyExample:
      'Exemplo engraçado: Imagina dizer a 10 colegas "Temos pulseiras!" e depois abrires a caixa e só sobrar 1 fio de lã e 2 missangas! Aqui anotas tudo para reabastecer a tempo.',
    quickStep: 'Adiciona os teus produtos com o preço e a quantidade real que tens hoje.',
  },
  client: {
    title: 'Clientes (Quem compra e como cuidar deles)',
    simpleExplanation:
      'Sem clientes não há empresa! Aqui guardas quem é o teu público-alvo e quem são os teus clientes reais para os atenderes melhor.',
    funnyExample:
      'Exemplo engraçado: Se sabes que a turma do 5.º B adora cadernos de futebol e a do 6.º A prefere autocolantes de gatos, sabes exatamente o que levar para cada recreio!',
    quickStep: 'Define o teu público-alvo e regista o primeiro cliente.',
  },
  marketing: {
    title: 'Marketing (Dar a conhecer sem mentir)',
    simpleExplanation:
      'Marketing é explicar com clareza e entusiasmo porque vale a pena conhecer o teu negócio — com cartazes, vídeos curtos ou redes sociais.',
    funnyExample:
      'Exemplo engraçado: Em vez de gritares "Compra já!", fazes um cartaz giro a mostrar o preço, uma foto real e 3 segundos de demonstração!',
    quickStep: 'Cria uma campanha simples com canal, mensagem clara e objetivo.',
  },
  equipa: {
    title: 'Gerir Equipa (Quem faz o quê)',
    simpleExplanation:
      'Mesmo numa mini-empresa de amigos, cada pessoa precisa de saber a sua missão: quem desenha, quem embala e quem faz as contas!',
    funnyExample:
      'Exemplo engraçado: Numa fábrica de tostas, se ninguém combinar quem barra a manteiga e quem corta o pão, acabam com queijo colado no teto!',
    quickStep: 'Adiciona os membros da equipa e as suas responsabilidades.',
  },
  test: {
    title: 'Testar Negócio (Checklist de Detetive)',
    simpleExplanation:
      'Antes de lançar a empresa a sério, fazemos uma inspeção para ver se não falta nada: nome, preços, lucro, stock e clientes.',
    funnyExample:
      'Exemplo engraçado: É como verificar se tens pára-quedas, capacete e sapatilhas antes de saltar para o grande lançamento!',
    quickStep: 'Revê os pontos de verificação para corrigir o que ainda estiver frágil.',
  },
  plan: {
    title: 'Plano de Negócio (O Mapa Completo)',
    simpleExplanation:
      'Reúne automaticamente tudo o que já preenchiste num documento bonito e organizado para imprimires ou mostrares.',
    funnyExample:
      'Exemplo engraçado: É o livro oficial de segredos da tua empresa, com todas as páginas preenchidas sem precisares de escrever duas vezes!',
    quickStep: 'Lê o resumo completo e exporta quando estiver pronto.',
  },
  presentation: {
    title: 'Apresentação (.pptx) — Hora do Pitch!',
    simpleExplanation:
      'Prepara slides fáceis e diretos para apresentares a tua empresa à turma, professores ou família em poucos minutos.',
    funnyExample:
      'Exemplo engraçado: Começa com "Sabias que metade da escola perde a borracha? Nós criámos a Borracha-Imã!" e ganha logo a atenção de todos!',
    quickStep: 'Personaliza os pontos da apresentação e descarrega em .pptx.',
  },
};
