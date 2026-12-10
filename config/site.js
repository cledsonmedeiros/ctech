// Dados do site e dos produtos: fonte única para SEO, home, rodapé e sitemap.
export const site = {
  url: 'https://ctech.foo',
  name: 'CTECH',
  tagline: 'software house',
  description:
    'Software house que cria aplicações web e mobile, produtos próprios e ferramentas gratuitas para desenvolvedores.',
  locale: 'pt_BR',
  email: 'contato@ctech.foo',
}

// status 'soon': card com selo "Em breve" e sem link.
// category/free alimentam o JSON-LD (só para produtos externos já no ar).
export const products = [
  {
    name: 'DivideAi',
    url: 'https://divideai.ctech.foo',
    external: true,
    logo: '/products/divideai.svg',
    description:
      'Divida a conta do restaurante com os amigos: igualmente ou pelo que cada um consumiu, com gorjeta personalizada. Grátis, sem cadastro e funciona offline.',
    cta: 'Abrir o DivideAi',
    category: 'FinanceApplication',
    free: true,
  },
  {
    name: 'ReplayCam',
    url: '/replaycam/privacidade',
    external: false,
    // Símbolo para fundo claro, do guia da marca do ReplayCam (docs/marca no repositório do app).
    logo: '/products/replaycam.svg',
    description:
      'App que guarda os últimos segundos da câmera e salva o replay quando você pede. Funciona offline e não coleta dados pessoais. No Android; iOS em breve.',
    cta: 'Política de privacidade',
  },
  {
    name: 'Mesa Posta',
    url: 'https://games.ctech.foo',
    external: true,
    logo: '/products/mesaposta.svg',
    description:
      'Jogos de tabuleiro e cartas com a família e os amigos, cada um no próprio celular, na mesma sala ou à distância. Para chamar a turma basta um link ou um QR code.',
    cta: 'Jogar agora',
    category: 'GameApplication',
  },
  {
    name: 'MatchFlow',
    url: 'https://matchflow.ctech.foo',
    external: true,
    logo: '/products/matchflow.svg',
    description:
      'Organize o racha de quadra: cobrança por Pix e controle de quem está em dia com os pagamentos, num app que se instala no celular.',
    cta: 'Abrir o MatchFlow',
    category: 'SportsApplication',
  },
  {
    name: 'StoneFlow',
    url: 'https://stoneflow.ctech.foo',
    external: true,
    logo: '/products/stoneflow.svg',
    description:
      'Gestão e orçamento para marmorarias e profissionais autônomos: medição, cálculo, aprovação do orçamento e histórico em um só lugar.',
    cta: 'Abrir o StoneFlow',
    category: 'BusinessApplication',
  },
  {
    name: 'Consulta CPF',
    url: 'https://consulta.ctech.foo',
    external: true,
    description: 'Consulta de dados cadastrais de CPF, com painel para os clientes que têm acesso.',
    cta: 'Acessar',
    category: 'BusinessApplication',
  },
  {
    name: 'AprovAI',
    status: 'soon',
    logo: '/products/aprovai.svg',
    description: 'App de estudo para concursos públicos brasileiros, com questões organizadas pelo formato de cada prova.',
  },
  {
    name: 'zaasp',
    status: 'soon',
    description:
      'Gateway de WhatsApp white-label para envio de mensagens: revenda espaços e gerencie as instâncias num painel com a sua marca.',
  },
]
