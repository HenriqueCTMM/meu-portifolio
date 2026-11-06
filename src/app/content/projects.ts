import { Localized } from './profile';

export type ProjectCategory = 'web' | 'data' | 'academic' | 'cloud';
export type PreviewKind = 'crm' | 'email' | 'reservae';

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  context: Localized<string>;
  description: Localized<string>;
  stack: readonly string[];
  preview?: PreviewKind;
  source?: string;
}

export const featuredProjects: readonly Project[] = [
  {
    id: 'induxdata',
    name: 'InduXdata CRM',
    category: 'web',
    context: {
      en: 'Professional · Business software',
      'pt-br': 'Profissional · Sistema de gestão',
    },
    description: {
      en: 'A business CRM built across frontend, backend and cloud infrastructure. Full ownership of its development and modernization.',
      'pt-br':
        'CRM empresarial desenvolvido do frontend à infraestrutura cloud. Responsabilidade integral pelo desenvolvimento e pela modernização.',
    },
    stack: ['Angular', 'Node.js', 'TypeScript', 'SQL Server', 'Cloud'],
    preview: 'crm',
  },
  {
    id: 'email',
    name: 'Email Campaign Manager',
    category: 'web',
    context: {
      en: 'Professional · Open-source frontend',
      'pt-br': 'Profissional · Frontend open source',
    },
    description: {
      en: 'An internal tool for organizing contacts and email campaigns. Public Angular frontend, with a private backend integrated with Amazon SES and SNS.',
      'pt-br':
        'Ferramenta interna para organizar contatos e campanhas de e-mail. Frontend Angular público e backend privado integrado ao Amazon SES e SNS.',
    },
    stack: ['Angular', 'Material', 'Tailwind CSS', 'Amazon SES', 'SNS'],
    preview: 'email',
    source: 'https://github.com/HenriqueCTMM/disparador-email',
  },
  {
    id: 'reservae',
    name: 'Reservaê',
    category: 'academic',
    context: { en: 'University extension project', 'pt-br': 'Projeto de extensão universitária' },
    description: {
      en: 'A restaurant reservation project connecting software development with a practical community context. Includes authentication and table management.',
      'pt-br':
        'Projeto de reservas para restaurantes que conecta desenvolvimento de software a um contexto prático de extensão. Inclui autenticação e gestão de mesas.',
    },
    stack: ['JavaScript', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    preview: 'reservae',
  },
];

export const otherProjects: readonly Project[] = [
  {
    id: 'citycorp',
    name: 'CityCorp Website',
    category: 'web',
    context: { en: 'Professional', 'pt-br': 'Profissional' },
    description: {
      en: 'A bilingual corporate website with a custom WordPress theme, content management and technical SEO.',
      'pt-br':
        'Site institucional bilíngue com tema WordPress próprio, gestão de conteúdo e SEO técnico.',
    },
    stack: ['WordPress', 'PHP', 'Tailwind CSS'],
  },
  {
    id: 'roteirum',
    name: 'Roteirum',
    category: 'web',
    context: { en: 'Personal · Prototype / MVP', 'pt-br': 'Pessoal · Protótipo / MVP' },
    description: {
      en: 'A film-oriented content platform prototype, with a React interface and a backend exploring AI generation and a credit model.',
      'pt-br':
        'Protótipo de plataforma de conteúdo audiovisual, com interface React e backend que explora geração com IA e um modelo de créditos.',
    },
    stack: ['React', 'Fastify', 'Prisma', 'Gemini'],
  },
  {
    id: 'market-tools',
    name: 'Market Analysis Tools',
    category: 'data',
    context: { en: 'Personal · Research tools', 'pt-br': 'Pessoal · Ferramentas de estudo' },
    description: {
      en: 'TypeScript and Python tools for market-data analysis, indicators and backtesting. Experimental work focused on data and simulation.',
      'pt-br':
        'Ferramentas em TypeScript e Python para análise de mercado, indicadores e backtesting. Trabalho experimental de dados e simulação.',
    },
    stack: ['TypeScript', 'Python', 'Pandas', 'NumPy'],
  },
  {
    id: 'crawler',
    name: 'Licensing Data Crawler',
    category: 'data',
    context: { en: 'Automation', 'pt-br': 'Automação' },
    description: {
      en: 'Browser automation for collecting public licensing information and organizing documents.',
      'pt-br':
        'Automação de navegador para coletar informações públicas de licenciamento e organizar documentos.',
    },
    stack: ['TypeScript', 'Playwright', 'Cheerio'],
  },
  {
    id: 'zencode',
    name: 'ZenCodeERP',
    category: 'web',
    context: { en: 'Desktop application', 'pt-br': 'Aplicação desktop' },
    description: {
      en: 'A desktop management application with inventory, stock movements and report exports.',
      'pt-br': 'Aplicação desktop de gestão com estoque, movimentações e exportação de relatórios.',
    },
    stack: ['C#', '.NET', 'WinForms', 'MySQL'],
  },
  {
    id: 'doefacil',
    name: 'DoeFácil',
    category: 'academic',
    context: { en: 'Academic project', 'pt-br': 'Projeto acadêmico' },
    description: {
      en: 'A donation-management console application with registration, search and file persistence.',
      'pt-br':
        'Aplicação de console para gestão de doações, com cadastro, pesquisa e persistência em arquivo.',
    },
    stack: ['C'],
  },
  {
    id: 'tic-tac-toe',
    name: 'Tic-Tac-Toe',
    category: 'academic',
    context: { en: 'Academic project', 'pt-br': 'Projeto acadêmico' },
    description: {
      en: 'A Windows Forms game exploring application state, game rules and a graphical interface.',
      'pt-br':
        'Jogo em Windows Forms que explora estado da aplicação, regras de jogo e interface gráfica.',
    },
    stack: ['C#', 'WinForms', '.NET Framework'],
  },
  {
    id: 'searxng',
    name: 'SearXNG Deployment Lab',
    category: 'cloud',
    context: { en: 'Infrastructure lab', 'pt-br': 'Laboratório de infraestrutura' },
    description: {
      en: 'A self-hosting lab using Docker Compose to configure an instance of the open-source SearXNG project.',
      'pt-br':
        'Laboratório de self-hosting com Docker Compose para configurar uma instância do projeto open source SearXNG.',
    },
    stack: ['Docker', 'Docker Compose', 'Self-hosting'],
  },
];

export const skillGroups = [
  {
    id: 'frontend',
    skills: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'Tailwind CSS', 'React'],
  },
  {
    id: 'backend',
    skills: [
      'Node.js',
      'Express',
      'Fastify',
      'Prisma',
      'REST APIs',
      'SQL Server',
      'MySQL',
      'PostgreSQL',
    ],
  },
  {
    id: 'cloud',
    skills: ['AWS', 'Microsoft Azure', 'EC2', 'RDS', 'Amazon SES', 'Amazon SNS', 'Linux', 'Docker'],
  },
] as const;
