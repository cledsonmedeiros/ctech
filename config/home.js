// Textos da home. Só afirmações verificáveis nos repositórios da CTECH (stack, produtos, práticas).

export const hero = {
  eyebrow: 'Software house · produtos próprios e sob medida',
  lines: ['Do rascunho', 'ao app no ar.'],
  sub: 'Desenhamos, construímos e mantemos aplicações web e mobile, para clientes e para os nossos próprios produtos.',
}

export const services = [
  {
    title: 'Aplicações web',
    text: 'Sistemas e PWAs rápidos, que funcionam bem no celular e podem ser instalados como app.',
    icon: 'M3 5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm5 16h8m-4-4v4',
  },
  {
    title: 'Apps mobile',
    text: 'Apps nativos para Android em Kotlin, que funcionam offline quando faz sentido. iOS chegando em breve, começando pelo ReplayCam.',
    icon: 'M8 3h8a2 2 0 012 2v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2zm4 15h.01',
  },
  {
    title: 'APIs e integrações',
    text: 'Back-ends em Node.js e Go com pagamentos por Pix e cartão, WhatsApp, filas e serviços de terceiros.',
    icon: 'M8 9l-3 3 3 3m8-6l3 3-3 3M13.5 5l-3 14',
  },
  {
    title: 'Infra e entrega',
    text: 'Deploy automatizado, releases com rollback e ambientes separados, na nuvem ou em VPS.',
    icon: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01',
  },
]

export const process = [
  { title: 'Entender', text: 'Começamos pelo problema do negócio, não pela tecnologia.' },
  { title: 'Prototipar', text: 'Um protótipo navegável para validar a ideia antes de investir pesado.' },
  { title: 'Construir', text: 'Entregas pequenas e frequentes, com testes e decisões registradas.' },
  { title: 'Evoluir', text: 'Depois do lançamento, acompanhamos, corrigimos e melhoramos.' },
]

export const stack = [
  'Vue', 'Nuxt', 'TypeScript', 'Node.js', 'NestJS', 'Fastify', 'AdonisJS', 'Kotlin',
  'Android', 'Go', 'MySQL', 'MongoDB', 'Redis', 'Tailwind CSS', 'GSAP',
]
