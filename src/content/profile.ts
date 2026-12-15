import type { ServerKey } from '../domain/types';

export type Project = {
  id: string;
  summary: string;
  featured?: boolean;
  context?: string;
  participation?: string;
  name: string;
  /** Exact heading and bullets of the project in the résumé PDF; only the projects listed there have it. */
  resume?: { title: string; bullets: string[] };
  description: string;
  url: string;
  /** Optional icon, e.g. '/images/projects/trembao.png'. Without it the UI falls back to a generic folder. */
  icon?: string;
  /** Technologies grouped by area; same shape as `Job.stack`. */
  stack?: StackGroup[];
  /** Detail blocks (features, architecture, ...), only with facts taken from the repos or given by the author. */
  sections?: {title: string; items: string[]}[];
  /** Extra links besides `url` (source, docs); only ones that were checked to exist. */
  links?: {label: string; href: string}[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  /** Company logo under public/, e.g. '/images/companies/upvox.png'; without it the UI shows the company initial. */
  logo?: string;
  /** What the company does, one line. */
  summary: string;
  /** "YYYY-MM" of the first month in `period`; orders the Experience view (the résumé keeps the PDF order). */
  start: string;
  /** Exact bullets of the résumé PDF. */
  bullets: string[];
  /** Reworded bullets for the screen (same facts plus details given by the author); falls back to `bullets`. */
  display?: string[];
  /** Highlighted figures, only ones stated in `bullets`. */
  metrics?: {value: string; label: string}[];
  /** Technologies grouped by area; an item with `hint` shows a short explanation next to its name. */
  stack?: StackGroup[];
};
export type StackItem = string | {name: string; hint: string};
export type StackGroup = {label: string; items: StackItem[]};
export type Degree = { school: string; course: string; period: string; logo?: string; status?: string; badge?: string; summary?: string };
/** `url` is an optional link to the talk's material or the certificate. */
export type HighlightItem = { title: string; issuer?: string; year?: string; url?: string };
export type Highlight = { label: string; items: HighlightItem[] };
/** Plain-text form of a highlight, as in the résumé: `title (issuer, year)`. */
export const highlightText = ({title, issuer, year}: HighlightItem) => {
  const by = [issuer, year].filter(Boolean).join(', ');
  return by ? `${title} (${by})` : title;
};
export type SkillGroup = { label: string; items: string };

export type Profile = {
  name: string;
  role: string;
  /** Line under the name in the résumé. */
  headline: string;
  location: string;
  website: string;
  /** "MM-DD"; the birthday decorations go up a week before it and stay a week after. */
  birthday: string;
  about: string;
  /** Personal note kept out of the professional summary. */
  interests: string;
  languages: string[];
  experience: Job[];
  education: Degree[];
  /** Certifications, academic recognitions and events. */
  highlights: Highlight[];
  /** "Competências técnicas" as written in the résumé. */
  skills: SkillGroup[];
  /** Technologies grouped by the rack server that represents them. */
  stack: Record<ServerKey, string[]>;
  github: string;
  linkedin: string;
  email: string;
  resume: string;
  projects: Project[];
};

// Source: Curriculo_Gabriel_Siqueira_ATS_v4.pdf. Empty links/contacts show an explicit "not configured" state.
export const profile: Profile = {
  name: 'Gabriel Siqueira',
  role: 'Engenheiro de Software · Fullstack',
  headline: 'Software Engineer | Fullstack Engineer | Node.js | TypeScript | Python | Arquitetura de Sistemas',
  location: 'Santa Rita do Sapucaí - MG',
  website: 'https://gabrielsiqueira.dev.br',
  birthday: '06-24',
  about:
    'Engenheiro de Software com experiência em desenvolvimento backend e arquitetura de sistemas, atuando com Node.js, TypeScript, Python, APIs, microsserviços, bancos SQL/NoSQL e sistemas distribuídos. Experiência na reconstrução e evolução de plataformas com grande base de usuários, definição de arquitetura, BFF, performance, segurança, integrações, automação e soluções com IA. Atuação em decisões técnicas, code review, mentoria, definição de tecnologias e interface com produto. Histórico de redução de aproximadamente 93% na latência de operações críticas (3 s para 200 ms) e de 50% em custos de serviços baseados em IA.',
  interests: 'Fora do código: academia, cultivar plantas, Stardew Valley e torcer pelo Botafogo.',
  languages: ['Inglês: Avançado'],
  experience: [
    {
      company: 'Mulher em Forma',
      role: 'Engenheiro de Software Sênior',
      period: 'set/2026 - atual',
      display: ["Participo das decisões de arquitetura, da escolha de tecnologias e do planejamento técnico, faço code review e mentoro 1 desenvolvedor, com interface direta com produto.", "Lidero tecnicamente a evolução do backend de uma plataforma com ~800 mil usuárias históricas e 15 mil ativas por mês."],
      summary: 'App de treino e nutrição personalizados para mulheres, com planejamento de refeições por IA e comunidade.',
      logo: '/images/companies/mulher-em-forma.png',
      start: '2026-09',
      metrics: [
        {value: '~800 mil', label: 'usuárias históricas'},
        {value: '~15 mil', label: 'usuárias ativas por mês'},
      ],
      stack: [
        {label: 'Backend', items: ['Node.js', 'TypeScript', 'Apollo GraphQL', 'Fastify', 'Python', 'FastAPI', 'Temporal', 'BullMQ', 'Strapi']},
        {label: 'IA', items: ['AI Agents', 'MCP', 'IA/LLMs']},
        {label: 'Dados', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Qdrant']},
        {label: 'Front e mobile', items: ['React', 'Next.js', 'React Native', 'Expo', 'Firebase']},
        {label: 'Arquitetura', items: ['BFF', 'Microsserviços', 'Eventos', 'Criptografia', 'Hashing', 'E-mail', 'Push']},
        {label: 'Infra', items: ['Cloudflare', 'Linux', 'VPS', 'CI/CD']},
        {label: 'Observabilidade', items: ['Grafana', 'Uptime Kuma', 'Amplitude']},
        {label: 'Qualidade', items: ['Vitest', 'Testes']},
      ],
      bullets: [
        'Responsável por decisões de arquitetura, definição de tecnologias, priorização e planejamento técnico, code review e mentoria de 1 desenvolvedor, mantendo interface direta com produto.',
        'Lidero tecnicamente a evolução do backend de uma plataforma com aproximadamente 800 mil usuárias históricas e 15 mil usuárias ativas por mês.',
      ],
    },
    {
      company: 'Mulher em Forma',
      role: 'Desenvolvedor Backend Pleno',
      period: 'mai/2025 - set/2026',
      display: ["Reconstruí o backend da plataforma, migrando do legado em PHP/WordPress para uma arquitetura com BFF, voltada a escalabilidade, manutenibilidade, segurança e integração entre serviços.", "Reduzi a latência de operações críticas de ~3 s para 200 ms (~93%), com cache em Redis, filas e GraphQL.", "Construí o backoffice do time de Customer Success, que centralizou operações antes espalhadas entre Monday, Jira e a plataforma legada e reduziu a dependência de ferramentas externas.", "Cortei 50% do custo dos serviços de IA escolhendo modelos (OpenAI e Gemini), reduzindo tokens e criando algoritmos próprios de otimização, incluindo algoritmos genéticos.", "Apliquei análise de dados, automações em n8n e análises periódicas por cron, e otimizei continuamente o fluxo de desenvolvimento."],
      summary: 'App de treino e nutrição personalizados para mulheres, com planejamento de refeições por IA e comunidade.',
      logo: '/images/companies/mulher-em-forma.png',
      start: '2025-05',
      metrics: [
        {value: '3 s → 200 ms', label: 'latência (~93% menor)'},
        {value: '-50%', label: 'custo de serviços de IA'},
      ],
      stack: [
        {label: 'Backend', items: ['Node.js', 'TypeScript', 'GraphQL', 'Fastify', 'BullMQ', 'Strapi']},
        {label: 'Arquitetura', items: ['BFF', 'Microsserviços', 'Eventos']},
        {label: 'Performance', items: ['Redis (cache)']},
        {label: 'Backoffice', items: ['React', 'Next.js', 'Firebase Auth', 'Unleash']},
        {label: 'IA', items: ['OpenAI', 'Gemini', 'Algoritmos genéticos', 'Otimização de tokens']},
        {label: 'Automação', items: ['n8n', 'Amplitude', 'Dashboards', 'Cron']},
      ],
      bullets: [
        'Reconstruí a arquitetura de backend da plataforma e implementei o padrão BFF, com foco em escalabilidade, manutenibilidade, segurança e integração entre serviços.',
        'Otimizei operações críticas, reduzindo a latência de aproximadamente 3 s para 200 ms - melhoria de cerca de 93%.',
        'Desenvolvi um backoffice completo para a equipe de Customer Success, centralizando operações antes distribuídas entre Monday, Jira e a gestão da plataforma legada, reduzindo dependência de ferramentas externas.',
        'Reduzi em 50% os custos de serviços baseados em IA por meio de seleção de modelos, redução de tokens e desenvolvimento de algoritmos próprios.',
        'Atuei com análise de dados, automações e otimização contínua do fluxo de desenvolvimento.',
      ],
    },
    {
      company: 'Mulher em Forma',
      role: 'Estagiário Full-stack',
      period: 'ago/2024 - abr/2025',
      display: ["Desenvolvi funcionalidades do app em React Native e participei da implantação da arquitetura de microsserviços com BFF.", "Criei agentes de IA no n8n (incluindo um de nutrição com RAG) e os serviços de notificações e de rede social, apoiando a escalabilidade da plataforma."],
      summary: 'App de treino e nutrição personalizados para mulheres, com planejamento de refeições por IA e comunidade.',
      logo: '/images/companies/mulher-em-forma.png',
      start: '2024-08',
      stack: [
        {label: 'Mobile', items: ['React Native', 'Expo', 'Expo Notifications', 'Firebase']},
        {label: 'Backend', items: ['Node.js', 'TypeScript', 'GraphQL', 'Fastify']},
        {label: 'Arquitetura', items: ['Microsserviços', 'BFF', 'Notificações', 'Rede social']},
        {label: 'IA', items: ['n8n', 'OpenAI', 'RAG', 'Qdrant']},
      ],
      bullets: [
        'Desenvolvi funcionalidades do aplicativo em React Native e participei da implantação de arquitetura de microsserviços com BFF.',
        'Criei agentes de IA com n8n e serviços de notificações e rede social, contribuindo para escalabilidade e evolução da plataforma.',
      ],
    },
    {
      company: 'Upvox',
      role: 'Desenvolvedor Backend Sênior',
      period: 'ago/2026 - atual',
      display: ["Transformo uma plataforma single-tenant em multi-tenant, para que vários experts operem e vendam cursos de forma independente, cada um com domínio próprio ou subdomínio automático.", "Reorganizo e refatoro o backend para padronizar o código e ganhar escalabilidade e manutenibilidade."],
      summary: 'Plataforma para experts criarem e venderem cursos com marca e domínio próprios, com ferramentas de IA personalizadas.',
      logo: '/images/companies/upvox.png',
      start: '2026-08',
      stack: [
        {label: 'Backend', items: ['Node.js', 'TypeScript', 'Fastify', 'BullMQ']},
        {label: 'Multi-tenant', items: ['PostgreSQL', 'RLS', 'Domínio personalizado', 'Subdomínio automático']},
        {label: 'Pagamentos e vídeo', items: ['Asaas', 'Bunny']},
        {label: 'IA', items: ['Agentes de IA']},
        {label: 'Qualidade e infra', items: ['Testes', 'Lint', 'CI/CD', 'VPS']},
      ],
      bullets: [
        'Atuo na transformação de uma plataforma originalmente single-tenant para arquitetura multi-tenant, permitindo que múltiplos experts operem e comercializem cursos de forma independente.',
        'Realizo organização e refatoração do backend, buscando maior padronização, escalabilidade e manutenibilidade.',
      ],
    },
    {
      company: 'Fluxo',
      role: 'Estagiário de Desenvolvimento',
      period: 'jan/2024 - jul/2024',
      display: ["Atuei como full-stack: API de análise de dados em Python com FastAPI, frontend em React/Next.js e apoio em deploy, configuração de ambientes e operação da aplicação."],
      summary: 'Empresa de people analytics.',
      start: '2024-01',
      stack: [
        {label: 'Dados', items: ['Python', 'FastAPI', 'Pandas', 'SQL', 'Supabase']},
        {label: 'Frontend', items: ['React', 'Next.js', 'shadcn/ui']},
        {label: 'Deploy', items: ['Vercel']},
      ],
      bullets: [
        'Atuei como desenvolvedor full-stack em diferentes frentes do projeto, incluindo o desenvolvimento de uma API de análise de dados em Python com FastAPI, frontend em React/Next.js e apoio em implantação, configuração de ambientes e operação da aplicação.',
      ],
    },
    {
      company: 'Instituto Nacional de Telecomunicações - Inatel',
      role: 'Monitor de Graduação',
      period: 'ago/2022 - dez/2025',
      display: ["Fui monitor de Banco de Dados 2, Cálculo Numérico, Paradigmas de Programação e Algoritmos e Estruturas de Dados 1 e 2, apoiando estudantes em programação, dados e resolução de problemas."],
      summary: 'Instituto de ensino e pesquisa em engenharia e telecomunicações, em Santa Rita do Sapucaí - MG.',
      logo: '/images/companies/inatel.png',
      start: '2022-08',
      stack: [
        {
          label: 'Disciplinas',
          items: [
            {name: 'Banco de Dados 2', hint: 'SQL avançado, transações e otimização de consultas'},
            {name: 'Cálculo Numérico', hint: 'métodos numéricos para resolver problemas matemáticos por computador'},
            {name: 'Paradigmas de Programação', hint: '12 linguagens de paradigmas diferentes'},
            {name: 'Algoritmos e Estruturas de Dados 1 e 2', hint: 'listas, árvores, grafos e análise de complexidade'},
          ],
        },
      ],
      bullets: [
        'Atuei como monitor nas disciplinas Banco de Dados 2, Cálculo Numérico, Paradigmas de Programação e Algoritmos e Estruturas de Dados 1 e 2, apoiando estudantes em conceitos de programação, dados e resolução de problemas.',
      ],
    },
    {
      company: 'Instituto Nacional de Telecomunicações - Inatel',
      role: 'Estagiário - NMAA',
      period: 'dez/2021 - dez/2023',
      summary: 'Núcleo de Métodos Ativos de Aprendizagem do Inatel, com projetos em Moodle, PHP e Django.',
      logo: '/images/companies/inatel.png',
      start: '2021-12',
      stack: [{label: 'Plataformas', items: ['Moodle', 'PHP', 'Django', 'Python']}],
      bullets: ['Atuei no desenvolvimento, implementação, manutenção e suporte de métodos de aprendizagem ativa.'],
    },
  ],
  education: [
    { school: 'Instituto Nacional de Telecomunicações - Inatel', course: 'Bacharelado em Engenharia de Software', period: 'fev/2021 - dez/2025', logo: '/images/companies/inatel.png', status: 'Concluído', badge: 'Melhor aluno da turma' },
    { school: 'SENAI Barbacena', course: 'Ensino Técnico em Tecnologia da Informação', period: 'mar/2017 - dez/2019', logo: '/images/companies/senai.png', status: 'Concluído' },
  ],
  highlights: [
    {
      label: 'IA & Engenharia',
      items: [
        {title: 'Claude Academy: Claude Code in Action', issuer: 'Anthropic', year: '2026'},
        {title: 'Claude Academy: Claude Code 101', issuer: 'Anthropic', year: '2026'},
        {title: 'Claude Academy: Claude 101', issuer: 'Anthropic', year: '2026'},
        {title: 'Generative AI Fundamentals', issuer: 'Databricks', year: '2025'},
        {title: 'Python - Advanced Module', issuer: 'Huawei', year: '2025'},
        {title: 'Mastering Prometheus and Grafana Stack', issuer: 'Udemy', year: '2026'},
      ],
    },
    {
      label: 'Reconhecimentos acadêmicos',
      items: [
        {title: 'Certificado de Mérito Acadêmico - 1º Lugar do Curso', issuer: 'Inatel', year: '2026'},
        {title: 'Excelência de Desempenho Acadêmico da Graduação', issuer: 'Inatel', year: '1º/2025'},
        {title: 'Excelência de Desempenho Acadêmico da Graduação', issuer: 'Inatel', year: '2º/2025'},
        {title: 'Excelência de Desempenho Acadêmico', issuer: 'Inatel', year: '2º/2024'},
        {title: 'Excelência de Desempenho Acadêmico', issuer: 'Inatel', year: '2º/2022'},
      ],
    },
    {
      label: 'Eventos',
      items: [
        {title: 'Palestra “A IA te ajudou a construir a coisa errada duas vezes mais rápido”', issuer: 'Hacktown (Speaker)', year: '2026', url: 'https://portfolio.hubproject.space/links?page=hacktown2026'},
        {title: 'Participação Campus Mobile', issuer: 'Claro', year: '2025'},
      ],
    },
  ],
  skills: [
    { label: 'Backend', items: 'Node.js, TypeScript, JavaScript, Python, Fastify, Express, FastAPI, REST APIs, GraphQL, BFF, microsserviços' },
    { label: 'Frontend & Mobile', items: 'React, Next.js, React Native, Flutter, Dart, HTML, CSS, Electron, PWA' },
    { label: 'Dados', items: 'MySQL, PostgreSQL, SQL, MongoDB, Redis, Neo4j, SQLite, NoSQL, modelagem e otimização de consultas' },
    { label: 'Arquitetura & Infra', items: 'Sistemas distribuídos, mensageria, filas, arquitetura orientada a eventos, multi-tenant, Docker, AWS, Cloudflare, CI/CD, Linux, VPS' },
    { label: 'Engenharia', items: 'Design patterns, testes automatizados, performance, segurança, criptografia, hashing, integrações, automação, n8n, IA generativa' },
  ],
  stack: {
    front: ['React', 'Next.js', 'React Native', 'Flutter', 'Dart', 'Electron', 'PWA', 'HTML', 'CSS'],
    back: ['Node.js', 'TypeScript', 'JavaScript', 'Python', 'Fastify', 'Express', 'FastAPI', 'REST', 'GraphQL', 'BFF', 'Microsserviços'],
    data: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Neo4j', 'SQLite'],
    infra: ['Docker', 'AWS', 'Cloudflare', 'CI/CD', 'Linux', 'VPS', 'Mensageria e filas', 'Multi-tenant'],
  },
  github: 'https://github.com/gabrielss2406',
  linkedin: 'https://www.linkedin.com/in/gabriel-siqueira-75889a195',
  email: 'gabrielss2406@gmail.com',
  resume: '/curriculo-gabriel-siqueira.pdf',
  projects: [
    {
      id: 'notachef',
      name: 'NotaChef',
      icon: '/images/projects/notachef.png',
      summary: 'Gestão e auditoria de NFC-e',
      description: 'Sistema para gestão e auditoria de notas fiscais de consumidor eletrônicas (NFC-e), com atendimento pelo WhatsApp automatizado por fluxos em n8n integrados a IA.',
      featured: false,
      url: '',
      stack: [
        {label: 'Backend', items: ['Node.js', 'TypeScript', 'Fastify']},
        {label: 'Dados', items: ['PostgreSQL', 'Drizzle ORM']},
        {label: 'Automação', items: ['n8n', 'IA', 'WhatsApp']},
      ],
      sections: [
        {
          title: 'Funcionalidades',
          items: [
            'Gestão e auditoria de NFC-e.',
            'Atendimento automatizado pelo WhatsApp com IA.',
          ],
        },
        {
          title: 'Arquitetura',
          items: [
            'Backend e API desenvolvidos com Node.js, TypeScript e Fastify.',
            'Banco PostgreSQL com Drizzle ORM.',
            'Fluxos de automação em n8n integrados a IA para o atendimento pelo WhatsApp.',
          ],
        },
        {
          title: 'Minha contribuição',
          items: [
            'Desenvolvimento do backend, da API e das automações de atendimento em n8n com IA.',
          ],
        },
      ],
    },
    {
      stack: [
        {label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query']},
        {label: 'Backend', items: ['Node.js', 'Fastify', 'Zod', 'Firebase Auth']},
        {label: 'Dados', items: ['PostgreSQL', 'Drizzle ORM', 'S3 (Garage)']},
        {label: 'Infra', items: ['Docker', 'Coolify', 'GitHub Actions']},
      ],
      id: 'trembao', summary: 'SaaS de pedidos e cardápio digital', featured: true,
      name: 'TremBão',
      icon: '/images/projects/trembao.png',
      description:
        'Plataforma SaaS de cardápio digital e gestão de pedidos, sem comissão por venda. Cada loja ganha subdomínio e app instalável (PWA) com a própria marca; o lojista recebe os pedidos num painel e o cliente pede pelo celular. Em operação com 5 clientes reais.',
      url: 'https://trembao.app/landing',
      sections: [
        {
          title: 'Para o lojista',
          items: [
            'Pedidos em kanban, do recebimento à entrega, com notificação push e impressão de comanda em impressora térmica.',
            'PDV para balcão e mesa.',
            'Emissão de nota fiscal (NFC-e).',
            'Cardápio com categorias, complementos, ingredientes, adicionais e controle de disponibilidade.',
            'Cupons percentuais, de valor fixo ou de frete grátis.',
            'Horário de funcionamento, taxa de entrega única ou por zonas, chave PIX e aparência da loja.',
            'Painel de métricas.',
          ],
        },
        {
          title: 'Para o cliente',
          items: [
            'Cardápio com busca e carrinho, entrega ou retirada.',
            'Pagamento por PIX com QR Code, ou dinheiro e cartão na entrega.',
            'Acompanhamento do pedido, com notificação push a cada mudança de status, e envio pelo WhatsApp.',
          ],
        },
        {
          title: 'Arquitetura',
          items: [
            'Multi-tenant por subdomínio: cada loja é identificada pelo slug e os dados ficam isolados por loja no PostgreSQL.',
            'Manifest do PWA gerado por loja, com nome, cor e ícone próprios.',
            'API Fastify organizada em módulos, validada com Zod e documentada em OpenAPI.',
            'Imagens de produto comprimidas no upload e guardadas em storage S3.',
            'Testes com Vitest e banco em memória (PGlite), CI no GitHub Actions e deploy em Docker.',
          ],
        },
      ],
      resume: {
        title: 'TremBão - Plataforma SaaS de cardápio e gestão de pedidos',
        bullets: [
          'Plataforma desenvolvida com Next.js e Fastify, utilizando arquitetura multi-tenant e PWA individualizada para cada cliente.',
          'Produto em operação com 5 clientes reais, oferecendo cardápio digital e gestão de pedidos sem comissão por venda.',
        ],
      },
    },
    {
      id: 'dezem', summary: 'Gestão de frota no desktop', featured: false,
      name: 'Gestão Dezem Transportes',
      description:
        'Aplicação desktop para gestão de pequena frota de caminhões de frete: viagens, custos, manutenção, contas a receber e acertos, tudo offline num banco SQLite local, com backup na nuvem e atualização automática.',
      url: 'https://github.com/gabrielss2406/dezem-transportes',
      icon: '/images/projects/dezem-transportes.png',
      stack: [
        {label: 'Desktop', items: ['Electron', 'React', 'TypeScript', 'Tailwind CSS']},
        {label: 'Dados', items: ['SQLite (better-sqlite3)', 'Cloudflare R2']},
        {label: 'Distribuição', items: ['electron-builder', 'electron-updater', 'GitHub Actions']},
      ],
      sections: [
        {
          title: 'Funcionalidades',
          items: [
            'Cadastro de caminhões, motoristas, clientes, produtos, fornecedores e terceiros.',
            'Viagens com paradas de abastecimento, tabela de preço por cliente e acertos com terceiros.',
            'Custos por categoria, contas a receber e saldo bancário.',
            'Manutenção com aviso por quilometragem e controle de créditos de óleo.',
            'Cálculo de salário dos motoristas.',
            'Relatórios em PDF de viagens, custos, recebíveis, preços e acertos.',
          ],
        },
        {
          title: 'Arquitetura',
          items: [
            'Processos main, preload e renderer separados; o renderer só acessa o banco por IPC, com handlers organizados por domínio.',
            'Banco SQLite local em modo WAL, com login protegido por hash de senha.',
            'Backup semanal compactado no Cloudflare R2, com restauração pelo app.',
            'Instaladores para Windows e Linux gerados no GitHub Actions a cada tag e atualização pelo GitHub Releases, instalada só quando o usuário confirma.',
            'Modo demonstração com dados fictícios em pasta isolada.',
          ],
        },
      ],
      resume: {
        title: 'Gestão Dezem Transportes - Aplicação desktop para gestão de frota',
        bullets: ['Aplicação desktop para gestão de pequena frota de caminhões de frete, desenvolvida com Electron e SQLite.'],
      },
    },
    {
      stack: [
        {label: 'Backend', items: ['Python', 'FastAPI']},
        {label: 'Dados e contexto', items: ['MySQL', 'MongoDB', 'Redis', 'Qdrant']},
        {label: 'IA', items: ['Groq', 'RAG']},
        {label: 'Interface', items: ['Next.js', 'TypeScript', 'TanStack Query']},
        {label: 'Infra', items: ['Docker']},
      ],
      id: 'tcc', summary: 'Otimização de consultas MySQL com IA', featured: false,
      name: 'TCC: otimização de consultas MySQL com IA',
      description:
        'Projeto de TCC desenvolvido em equipe para otimizar consultas MySQL com IA. Usa a estrutura do banco como contexto para sugerir índices e reescrever consultas, executa as versões original e otimizada e compara suas métricas de desempenho.',
      url: '',
      links: [
        {label: 'Código da API de otimização', href: 'https://github.com/TCC-Xico-Gabz-Markin-Mathz/DBStructureAPI'},
        {label: 'Código dos agentes', href: 'https://github.com/TCC-Xico-Gabz-Markin-Mathz/Agents-API'},
        {label: 'Código da interface', href: 'https://github.com/TCC-Xico-Gabz-Markin-Mathz/user_interface'},
      ],
      sections: [
        {title: 'Funcionalidades', items: [
          'Sugestão de índices e reescrita de consultas a partir da estrutura do banco.',
          'Execução das consultas original e otimizada, com coleta e comparação de métricas.',
          'Análise dos efeitos das otimizações com modelos de linguagem.',
        ]},
        {title: 'Arquitetura', items: [
          'APIs em Python e FastAPI para estrutura do banco, execução de consultas e agentes de IA.',
          'MySQL para execução, MongoDB para estrutura e registros, e Redis para cache.',
          'Serviço de agentes com contexto via Qdrant e integração com modelos via Groq.',
          'Interface em Next.js e TypeScript, com TanStack Query; serviços conteinerizados com Docker.',
        ]},
      ],
      resume: {
        title: 'TCC - Otimização de consultas MySQL com Inteligência Artificial',
        bullets: [
          'Desenvolvimento de abordagem baseada em IA para propor índices e reescritas de consultas MySQL, com execução comparativa e análise de métricas de performance.',
        ],
      },
    },
    // Entries below are not in the résumé PDF; facts come from the public GitHub repos (READMEs, package.json, source).
    {
      id: 'ferias', summary: 'Planejamento de férias individual e em grupo', featured: true,
      name: 'Planejador de Férias',
      description:
        'Sugere os melhores períodos de férias emendando fins de semana e feriados, dentro das regras da CLT. Exporta para o calendário (.ics) e tem férias em grupo com código compartilhado.',
      url: 'https://github.com/gabrielss2406/planejador-ferias',
      icon: '/images/projects/planejador-ferias.png',
      links: [{label: 'Site', href: 'https://planejadordeferias.gabrielsiqueira.dev.br'}],
      sections: [
        {
          title: 'Funcionalidades',
          items: [
            'Busca os melhores períodos respeitando a CLT: até 3 períodos, o menor com 5 dias ou mais e o maior com 14 dias ou mais.',
            'Considera feriados nacionais, estaduais e municipais, estes a partir de uma base aberta.',
            'Copia o resumo do plano, baixa um ticket de viagem em PNG e exporta eventos .ics para Google Agenda, Outlook e Apple Calendário.',
            'Guarda até 12 planos no navegador e marca o plano escolhido.',
            'Férias em grupo: um código de 5 números reúne colegas, e cada um vê numa régua do ano o plano escolhido dos outros.',
          ],
        },
        {
          title: 'Como foi feito',
          items: [
            'O cálculo roda inteiro no navegador; só as férias em grupo usam um servidor Node com SQLite embutido.',
            'Lógica de datas, feriados e validação do plano compartilhada entre navegador e servidor.',
            'Empacotado em Docker, com páginas estáticas para SEO geradas no build.',
          ],
        },
      ],
      stack: [
        {label: 'Frontend', items: ['React', 'TypeScript', 'Vite']},
        {label: 'Servidor', items: ['Node.js', 'SQLite']},
        {label: 'Infra', items: ['Docker', 'VPS']},
      ],
    },
    {
      id: 'moneyball',
      summary: 'Dados e IA para explorar jogadores no Football Manager',
      featured: false,
      name: 'FM Moneyball Scout',
      description:
        'Aplica a filosofia Moneyball ao Football Manager: importa listas de jogadores (.html), mostra os atributos em tabela interativa, salva visões e gera análise de perfil com IA. Em português, inglês e espanhol.',
      url: 'https://github.com/gabrielss2406/FM-Moneyball-Scout',
      icon: '/images/projects/fm-moneyball-scout.png',
      sections: [
        {
          title: 'Ideia',
          items: [
            'Inspirado no Moneyball: em vez de estrelas e fama, usa estatísticas para achar jogadores bons e subvalorizados e montar um elenco competitivo com orçamento limitado.',
          ],
        },
        {
          title: 'Funcionalidades',
          items: [
            'Importa listas de jogadores exportadas do jogo (.html) e as mostra em tabela interativa.',
            'Análise por IA do perfil, pontos fortes, fracos e potencial do jogador.',
            'Visões salvas, com configurações de colunas e filtros.',
            'Conta de usuário para guardar visões e histórico; interface em português, inglês e espanhol.',
          ],
        },
        {title: 'Arquitetura', items: [
          'Frontend em React, TypeScript e Vite, com estado em Zustand e consultas e mutações em TanStack Query.',
          'Arquivos HTML enviados à API para processamento; análises de IA solicitadas ao backend.',
          'Autenticação Firebase, interface multilíngue com Tolgee e controle de funcionalidades com Unleash.',
        ]},
      ],
      stack: [
        {label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Zustand', 'TanStack Query']},
        {label: 'Formulários', items: ['React Hook Form', 'Zod']},
        {label: 'Plataforma', items: ['Firebase Auth', 'Unleash', 'Tolgee']},
      ],
    },
    {
      id: 'connectfarm',
      summary: 'Gestão de rebanho com análises e localização',
      featured: true,
      name: 'ConnectFarm',
      description:
        'Projeto acadêmico apresentado na Fetin 2024 para gestão de rebanho bovino, com acompanhamento de peso, saúde, vacinação, finanças e localização dos animais. Reúne aplicativo móvel, API, painel de análises e um sistema de simulação de localização e visualização de pesagens.',
      url: 'https://connect-farm-web-app.vercel.app',
      icon: '/images/projects/connectfarm.png',
      links: [
        {label: 'Código da API', href: 'https://github.com/gabrielss2406/ConnectFarm-API'},
        {label: 'Código do painel', href: 'https://github.com/gabrielss2406/ConnectFarm-WebAPP'},
        {label: 'Código de localização e pesagens', href: 'https://github.com/gabrielss2406/ConnectFarm-LocalizationSystem'},
      ],
      sections: [
        {
          title: 'Funcionalidades',
          items: [
            'Registro de animais e bezerros, com acompanhamento de peso, saúde e vacinação.',
            'Análises financeiras e projeções estatísticas de receitas, despesas e crescimento dos bezerros.',
            'Mapa de localização dos animais, com identificação dos que estão fora dos limites definidos.',
            'Simulador de localização e painel de pesagem atualizado via Socket.IO.',
          ],
        },
        {
          title: 'Arquitetura',
          items: [
            'API em Python com FastAPI, Supabase e MongoDB, compartilhada pelo aplicativo e pelo painel web.',
            'Painel em Next.js e TypeScript, com gráficos ApexCharts e mapas Leaflet.',
            'Serviço de localização e pesagens em Node.js e Express, com MongoDB e Socket.IO.',
            'API com autenticação por token, notificações push via OneSignal e testes com Pytest.',
          ],
        },
        {
          title: 'Minha contribuição',
          items: [
            'Desenvolvimento da API, do painel web e do sistema de localização e pesagens.',
            'Trabalho em equipe; o aplicativo móvel foi desenvolvido por outra integrante.',
          ],
        },
      ],
      stack: [
        {label: 'API', items: ['Python', 'FastAPI', 'Supabase', 'MongoDB', 'OneSignal', 'Pytest']},
        {label: 'Painel web', items: ['Next.js', 'TypeScript', 'ApexCharts', 'Leaflet']},
        {label: 'Localização e pesagens', items: ['Node.js', 'TypeScript', 'Express', 'MongoDB', 'Socket.IO']},
        {label: 'Deploy', items: ['Vercel', 'Railway']},
      ],
    },
    {
      id: 'elodrinks',
      summary: 'Gestão de pedidos e orçamentos para serviços de bar',
      featured: false,
      name: 'EloDrinks',
      description: 'Projeto acadêmico da disciplina de Tópicos Especiais para gestão de serviços de bar em eventos. O painel reúne produtos, pacotes, estruturas, clientes e pedidos com seus orçamentos.',
      url: 'https://elo-drinks-web.vercel.app',
      icon: '/images/projects/elodrinks.png',
      links: [{label: 'Código do painel', href: 'https://github.com/gabrielss2406/EloDrinksWeb'}],
      sections: [
        {title: 'Funcionalidades', items: [
          'Cadastro de produtos, pacotes, promoções, estruturas de bar e clientes.',
          'Consulta de pedidos, com datas do evento, local, número de convidados e orçamento.',
          'Confirmação e cancelamento de pedidos, com notificações ao cliente.',
        ]},
        {title: 'Arquitetura', items: [
          'Painel em Next.js e TypeScript integrado à API do projeto.',
          'Consultas e mutações com TanStack Query; formulários com React Hook Form e validação Zod.',
        ]},
        {title: 'Minha contribuição', items: ['Desenvolvimento do painel web em um trabalho em equipe; backend e aplicativo desenvolvidos por colegas.']},
      ],
      stack: [
        {label: 'Frontend', items: ['Next.js', 'TypeScript', 'TanStack Query']},
        {label: 'Formulários', items: ['React Hook Form', 'Zod']},
        {label: 'Deploy', items: ['Vercel']},
      ],
    },
    {
      id: 'horta',
      summary: 'Controle de irrigação via MQTT',
      featured: false,
      name: 'Horta Inteligente',
      description: 'Projeto pessoal para controlar a irrigação da horta de casa por um painel web. O servidor envia comandos por MQTT ao ESP, que aciona uma saída pelo tempo definido e a desliga automaticamente ao final.',
      url: 'https://personal-api-horta-inteligente.6v8shu.easypanel.host',
      links: [{label: 'Código', href: 'https://github.com/gabrielss2406/mqtt-horta-inteligente'}],
      sections: [
        {
          title: 'Funcionalidades',
          items: [
            'Acionamento por duração definida, com desligamento automático no ESP.',
            'Comando de parada para interromper a execução.',
            'Painel web com login e consulta ao histórico de acionamentos.',
          ],
        },
        {title: 'Arquitetura', items: [
          'API e painel servidos por Node.js e Express, com comandos enviados ao ESP via MQTT.',
          'Histórico de acionamentos no Redis; comandos e histórico protegidos por JWT.',
          'Helmet, limite de requisições por IP e CORS restrito aos domínios do projeto.',
          'Servidor empacotado em Docker.',
        ]},
      ],
      stack: [
        {label: 'Dispositivo', items: ['ESP (Arduino)', 'MQTT']},
        {label: 'Servidor', items: ['Node.js', 'Express', 'Redis', 'JWT', 'Helmet']},
        {label: 'Infra', items: ['Docker']},
      ],
    },
  ],
};
