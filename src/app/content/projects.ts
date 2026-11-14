import { Localized } from './profile';

export const projectCategories = ['web', 'cms', 'desktop', 'data', 'cloud'] as const;
export type ProjectCategory = (typeof projectCategories)[number];
export type PreviewKind = 'crm' | 'email' | 'reservae';

export interface BackendIntegration {
  id: string;
  name: string;
  description: Localized<string>;
}

export interface BackendIntegrationsContent {
  summary: Localized<string>;
  ownership: Localized<string>;
  services: readonly BackendIntegration[];
}

export interface ProjectBackend {
  name: string;
  description: Localized<string>;
  stack: readonly string[];
  integrations?: BackendIntegrationsContent;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  description: Localized<string>;
  stack: readonly string[];
  backend?: ProjectBackend;
  preview?: PreviewKind;
  source?: string;
}

export const featuredProjects: readonly Project[] = [
  {
    id: 'induxdata',
    name: 'InduXdata CRM',
    category: 'web',
    description: {
      en: 'A business CRM built across frontend, backend and cloud infrastructure. Full ownership of its development and modernization.',
      'pt-br':
        'CRM empresarial desenvolvido do frontend à infraestrutura cloud. Responsabilidade integral pelo desenvolvimento e pela modernização.',
    },
    stack: ['Angular', 'TypeScript', 'Angular Material', 'RxJS'],
    backend: {
      name: 'induxdata-backend',
      description: {
        en: 'CRM APIs and business logic, with Prisma and SQL Server for data access. Background jobs with BullMQ and Redis handle reports, appointments and email follow-ups.',
        'pt-br':
          'APIs e regras de negócio do CRM, com Prisma e SQL Server no acesso a dados. Filas com BullMQ e Redis processam relatórios, compromissos e follow-ups por e-mail.',
      },
      stack: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'SQL Server', 'BullMQ', 'Redis'],
      integrations: {
        summary: {
          en: 'The frontend accesses these microservices exclusively through the main backend, which coordinates the integrations and provides the resulting data.',
          'pt-br':
            'O frontend acessa esses microsserviços exclusivamente pelo backend principal, que coordena as integrações e disponibiliza os dados resultantes.',
        },
        ownership: {
          en: 'I developed the microservices and their integrations.',
          'pt-br': 'Desenvolvi os microsserviços e suas integrações.',
        },
        services: [
          {
            id: 'investimentos-diretos',
            name: 'Investimentos Diretos',
            description: {
              en: 'Finds active projects linked to the selected company in internal corporate databases, cross-references them with public data from Brazil’s Federal Revenue Service, and imports the results into the user’s database.',
              'pt-br':
                'Consulta projetos ativos vinculados à empresa selecionada pelo usuário, cruza informações de bases corporativas internas com dados públicos da Receita Federal e importa o resultado para a base do usuário.',
            },
          },
          {
            id: 'industrias-premium',
            name: 'Indústrias Premium',
            description: {
              en: 'Enriches the selected industrial company’s records with public data from Brazil’s Federal Revenue Service and internal corporate databases, then imports the results into the user’s database.',
              'pt-br':
                'Enriquece os dados da indústria selecionada com informações públicas da Receita Federal e bases corporativas internas, importando o resultado para a base do usuário.',
            },
          },
        ],
      },
    },
    preview: 'crm',
  },
  {
    id: 'email',
    name: 'Email Campaign Manager',
    category: 'web',
    description: {
      en: 'An internal tool for organizing contacts and email campaigns. Public Angular frontend, with a private backend integrated with Amazon SES and SNS.',
      'pt-br':
        'Ferramenta interna para organizar contatos e campanhas de e-mail. Frontend Angular público e backend privado integrado ao Amazon SES e SNS.',
    },
    stack: ['Angular', 'TypeScript', 'Angular Material', 'Tailwind CSS'],
    backend: {
      name: 'project-photon',
      description: {
        en: 'Contact and campaign APIs backed by MongoDB. Bull and Redis queues process email delivery through Amazon SES, with Amazon SNS notifications for delivery events.',
        'pt-br':
          'APIs de contatos e campanhas com persistência em MongoDB. Filas com Bull e Redis processam envios pelo Amazon SES, com notificações do Amazon SNS sobre eventos de entrega.',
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
    source: 'https://github.com/HenriqueCTMM/disparador-email',
  },
  {
    id: 'reservae',
    name: 'Reservaê',
    category: 'web',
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
  },
  {
    id: 'market-tools',
    name: 'Market Analysis Tools',
    category: 'data',
    description: {
      en: 'TypeScript and Python tools for market-data analysis, indicators and backtesting. Experimental work focused on data and simulation.',
      'pt-br':
        'Ferramentas em TypeScript e Python para análise de mercado, indicadores e backtesting. Trabalho experimental de dados e simulação.',
    },
    stack: ['TypeScript', 'Python', 'pandas', 'NumPy'],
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
