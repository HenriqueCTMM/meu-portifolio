import { Localized } from './profile';

export const projectCategories = ['web', 'cms', 'desktop', 'data', 'cloud'] as const;
export type ProjectCategory = (typeof projectCategories)[number];
export type PreviewKind = 'crm' | 'email' | 'reservae';
export type ProjectSourceKind = 'project' | 'frontend' | 'backendVersion';

interface ProjectSource {
  kind: ProjectSourceKind;
  url: string;
}

export interface ProjectBackend {
  description: Localized<string>;
  stack: readonly string[];
  integrations?: Localized<string>;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  description: Localized<string>;
  stack: readonly string[];
  backend?: ProjectBackend;
  preview?: PreviewKind;
  sources?: readonly ProjectSource[];
}

export const featuredProjects: readonly Project[] = [
  {
    id: 'induxdata',
    name: 'InduXdata',
    category: 'web',
    description: {
      en: 'A business CRM for Brazil’s industrial market. Full ownership of its development and modernization, from the application to the cloud infrastructure.',
      'pt-br':
        'CRM empresarial voltado ao mercado industrial brasileiro. Responsabilidade integral pelo desenvolvimento e pela modernização, da aplicação à infraestrutura cloud.',
    },
    stack: ['Angular', 'TypeScript', 'Angular Material', 'RxJS'],
    backend: {
      description: {
        en: 'APIs and business logic for the CRM, with background processing for reports, appointments and follow-ups.',
        'pt-br':
          'APIs e regras de negócio do CRM, com processamento em segundo plano para relatórios, compromissos e follow-ups.',
      },
      stack: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'SQL Server', 'BullMQ', 'Redis'],
      integrations: {
        en: 'The CRM includes integrations for looking up and enriching company records.',
        'pt-br': 'O CRM reúne integrações para consulta e enriquecimento de dados empresariais.',
      },
    },
    preview: 'crm',
  },
  {
    id: 'email',
    name: 'Email Campaign Manager',
    category: 'web',
    description: {
      en: 'An internal tool for managing contacts and email campaigns. The Angular frontend is public and the backend code is private.',
      'pt-br':
        'Ferramenta interna para gerenciar contatos e campanhas de e-mail. O frontend Angular é público e o código do backend é privado.',
    },
    stack: ['Angular', 'TypeScript', 'Angular Material', 'Tailwind CSS'],
    backend: {
      description: {
        en: 'APIs for managing contacts and campaigns, with asynchronous email sending and delivery-event tracking.',
        'pt-br':
          'APIs para gerenciar contatos e campanhas, com envio assíncrono de e-mails e acompanhamento de eventos de entrega.',
      },
      stack: [
        'Node.js',
        'TypeScript',
        'Express',
        'MongoDB',
        'Bull',
        'Redis',
        'Amazon SES',
        'Amazon SNS',
      ],
    },
    preview: 'email',
    sources: [{ kind: 'frontend', url: 'https://github.com/HenriqueCTMM/disparador-email' }],
  },
  {
    id: 'reservae',
    name: 'Reservaê',
    category: 'web',
    description: {
      en: 'A restaurant reservation project connecting software development with a practical community context. Includes authentication and table management. The original version uses Firebase.',
      'pt-br':
        'Projeto de reservas para restaurantes que conecta desenvolvimento de software a um contexto prático de extensão. Inclui autenticação e gestão de mesas. A versão original usa Firebase.',
    },
    stack: ['JavaScript', 'Firebase', 'Tailwind CSS'],
    backend: {
      description: {
        en: 'In the current version, Express serves both the EJS pages and a custom API, with shared sessions and MySQL storage. The backend calculates table availability from opening hours and confirms reservations in transactions to prevent double bookings.',
        'pt-br':
          'Na versão atual, o Express serve as páginas EJS e uma API própria, com sessões compartilhadas e dados no MySQL. O backend calcula a disponibilidade das mesas a partir dos horários do restaurante e confirma reservas em transações para evitar conflitos.',
      },
      stack: ['Node.js', 'Express', 'EJS', 'MySQL'],
    },
    preview: 'reservae',
    sources: [{ kind: 'backendVersion', url: 'https://github.com/HenriqueCTMM/reservae' }],
  },
];

export const otherProjects: readonly Project[] = [
  {
    id: 'citycorp',
    name: 'CityCorp',
    category: 'cms',
    description: {
      en: 'A bilingual corporate website with a custom WordPress theme, content management and technical SEO.',
      'pt-br':
        'Site institucional bilíngue com tema WordPress próprio, gestão de conteúdo e SEO técnico.',
    },
    stack: ['WordPress', 'PHP', 'Tailwind CSS'],
  },
  {
    id: 'bvmi',
    name: 'BVMI',
    category: 'cms',
    description: {
      en: 'A WordPress website with a custom-built theme and a dedicated plugin for generating news sitemaps.',
      'pt-br':
        'Site WordPress com desenvolvimento de tema próprio e de um plugin dedicado à geração de sitemaps de notícias.',
    },
    stack: ['WordPress', 'PHP'],
  },
  {
    id: 'roteirum',
    name: 'Roteirum',
    category: 'web',
    description: {
      en: 'A film-oriented content platform prototype, with a React interface and a backend exploring AI generation and a credit model.',
      'pt-br':
        'Protótipo de plataforma de conteúdo audiovisual, com interface React e backend que explora geração com IA e um modelo de créditos.',
    },
    stack: ['React', 'Fastify', 'Prisma', 'Gemini'],
    sources: [{ kind: 'frontend', url: 'https://github.com/lucasrubo/Roteirum' }],
  },
  {
    id: 'market-tools',
    name: 'Futures Grid Analyzer',
    category: 'data',
    description: {
      en: 'A Python command-line tool that analyzes public Binance Futures data across timeframes and simulates grid strategies. It does not place trades.',
      'pt-br':
        'Ferramenta de linha de comando em Python que analisa dados públicos da Binance Futures em diferentes intervalos e simula estratégias de grid. Não executa ordens.',
    },
    stack: ['Python', 'pandas', 'NumPy'],
    sources: [{ kind: 'project', url: 'https://github.com/HenriqueCTMM/Futures-Grid-Analyzer' }],
  },
  {
    id: 'crawler',
    name: 'Licensing Data Crawler',
    category: 'data',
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
    category: 'desktop',
    description: {
      en: 'A desktop management application with inventory, stock movements and report exports.',
      'pt-br': 'Aplicação desktop de gestão com estoque, movimentações e exportação de relatórios.',
    },
    stack: ['C#', '.NET', 'WinForms', 'MySQL'],
    sources: [{ kind: 'project', url: 'https://github.com/VictorHugoGutierrez/ZenCodeERP' }],
  },
  {
    id: 'searxng',
    name: 'SearXNG Deployment Lab',
    category: 'cloud',
    description: {
      en: 'A self-hosting lab using Docker Compose to configure an instance of the open-source SearXNG project.',
      'pt-br':
        'Laboratório de self-hosting com Docker Compose para configurar uma instância do projeto open source SearXNG.',
    },
    stack: ['SearXNG', 'Docker', 'Docker Compose'],
  },
];

export const allProjects: readonly Project[] = [...featuredProjects, ...otherProjects];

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
