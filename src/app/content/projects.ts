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

export interface ProjectDetailContent {
  summary: string;
  challenge: string;
  role: string;
  contributions: readonly string[];
  architecture: readonly { title: string; description: string }[];
  decisions: readonly { title: string; description: string }[];
  outcome: string;
}

export interface ProjectDetails {
  slug: string;
  content: Localized<ProjectDetailContent>;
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
  details?: ProjectDetails;
}

export type DetailedProject = Project & { details: ProjectDetails };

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
    details: {
      slug: 'induxdata',
      content: {
        en: {
          summary:
            'A business CRM connecting an Angular interface, business APIs, background jobs and data-enrichment microservices.',
          challenge:
            'Bring business operations, company information and follow-ups together in a CRM, while maintaining and modernizing the application and the cloud infrastructure behind it.',
          role: 'End-to-end development and modernization, from the application to the cloud infrastructure.',
          contributions: [
            'Developed the Angular frontend and the Node.js / TypeScript backend, including APIs and business rules.',
            'Implemented background processing for reports, appointments and email follow-ups with BullMQ and Redis.',
            'Developed the Investimentos Diretos and Indústrias Premium microservices and their integrations with the main backend.',
          ],
          architecture: [
            {
              title: 'Angular frontend',
              description:
                'The user interface accesses business data and operations through the main backend.',
            },
            {
              title: 'induxdata-backend',
              description: 'Node.js APIs coordinate business rules, data access and integrations.',
            },
            {
              title: 'Data and background jobs',
              description:
                'Prisma and SQL Server support persistence; BullMQ and Redis process background tasks.',
            },
          ],
          decisions: [
            {
              title: 'A single entry point for integrations',
              description:
                'The frontend accesses the data microservices exclusively through the main backend, which coordinates requests and provides the resulting data.',
            },
            {
              title: 'Background processing',
              description:
                'Reports, appointments and email follow-ups use queues, separating these tasks from the application’s HTTP request flow.',
            },
            {
              title: 'Company-data enrichment',
              description:
                'The microservices cross-reference internal corporate databases with public data from Brazil’s Federal Revenue Service and import the results into the user’s database.',
            },
          ],
          outcome:
            'A CRM spanning interface, business logic, persistence and background processing, with integrated services for finding active projects and enriching industrial-company records.',
        },
        'pt-br': {
          summary:
            'CRM empresarial que conecta uma interface Angular, APIs de negócio, tarefas em segundo plano e microsserviços de enriquecimento de dados.',
          challenge:
            'Reunir operações de negócio, informações de empresas e follow-ups em um CRM, mantendo e modernizando a aplicação e a infraestrutura cloud que a sustenta.',
          role: 'Desenvolvimento e modernização de ponta a ponta, da aplicação à infraestrutura cloud.',
          contributions: [
            'Desenvolvi o frontend Angular e o backend Node.js / TypeScript, incluindo APIs e regras de negócio.',
            'Implementei o processamento de relatórios, compromissos e follow-ups por e-mail em segundo plano com BullMQ e Redis.',
            'Desenvolvi os microsserviços Investimentos Diretos e Indústrias Premium e suas integrações com o backend principal.',
          ],
          architecture: [
            {
              title: 'Frontend Angular',
              description:
                'A interface acessa os dados e as operações de negócio pelo backend principal.',
            },
            {
              title: 'induxdata-backend',
              description:
                'As APIs Node.js coordenam regras de negócio, acesso a dados e integrações.',
            },
            {
              title: 'Dados e tarefas em segundo plano',
              description:
                'Prisma e SQL Server dão suporte à persistência; BullMQ e Redis processam tarefas em segundo plano.',
            },
          ],
          decisions: [
            {
              title: 'Entrada única para as integrações',
              description:
                'O frontend acessa os microsserviços de dados exclusivamente pelo backend principal, que coordena as consultas e disponibiliza os dados resultantes.',
            },
            {
              title: 'Processamento em segundo plano',
              description:
                'Relatórios, compromissos e follow-ups por e-mail usam filas, separando essas tarefas do fluxo de requisições HTTP da aplicação.',
            },
            {
              title: 'Enriquecimento de dados de empresas',
              description:
                'Os microsserviços cruzam bases corporativas internas com dados públicos da Receita Federal e importam o resultado para a base do usuário.',
            },
          ],
          outcome:
            'CRM com interface, regras de negócio, persistência e processamento em segundo plano, com serviços integrados para consultar projetos ativos e enriquecer cadastros de indústrias.',
        },
      },
    },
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
    details: {
      slug: 'email-campaign-manager',
      content: {
        en: {
          summary:
            'An internal campaign-management tool connecting a public Angular frontend to a private backend with email queues and delivery-event integrations.',
          challenge:
            'Organize contacts and email campaigns, connecting the management interface to background delivery and delivery-event notifications.',
          role: 'Development of the Angular frontend and the backend for contacts, campaigns and email-delivery integrations.',
          contributions: [
            'Developed the Angular interface for organizing contacts and email campaigns.',
            'Developed project-photon, with contact and campaign APIs and MongoDB persistence.',
            'Integrated Bull and Redis queues with Amazon SES delivery and Amazon SNS notifications for delivery events.',
          ],
          architecture: [
            {
              title: 'Angular frontend',
              description: 'The management interface organizes contacts and campaigns.',
            },
            {
              title: 'project-photon',
              description: 'Node.js APIs handle contacts and campaigns, with MongoDB persistence.',
            },
            {
              title: 'Delivery and events',
              description:
                'Bull and Redis process delivery through Amazon SES; Amazon SNS provides delivery-event notifications.',
            },
          ],
          decisions: [
            {
              title: 'Separate frontend and backend',
              description:
                'The public Angular frontend communicates with project-photon, which contains the APIs, persistence and email-service integrations.',
            },
            {
              title: 'Queued email delivery',
              description:
                'Bull and Redis handle background delivery, separating campaign management from the work of sending emails.',
            },
            {
              title: 'Delivery-event integration',
              description:
                'Amazon SES provides email delivery, while Amazon SNS notifications make delivery events available to the backend.',
            },
          ],
          outcome:
            'A tool combining contact and campaign management with queued email delivery and delivery-event notifications. The public frontend repository provides a code sample of the interface.',
        },
        'pt-br': {
          summary:
            'Ferramenta interna de campanhas que conecta um frontend Angular público a um backend privado com filas de envio e integrações de eventos de entrega.',
          challenge:
            'Organizar contatos e campanhas de e-mail, conectando a interface de gestão ao envio em segundo plano e às notificações de eventos de entrega.',
          role: 'Desenvolvimento do frontend Angular e do backend de contatos, campanhas e integrações de envio de e-mail.',
          contributions: [
            'Desenvolvi a interface Angular para organizar contatos e campanhas de e-mail.',
            'Desenvolvi o project-photon, com APIs de contatos e campanhas e persistência em MongoDB.',
            'Integrei filas Bull e Redis ao envio pelo Amazon SES e às notificações do Amazon SNS sobre eventos de entrega.',
          ],
          architecture: [
            {
              title: 'Frontend Angular',
              description: 'A interface de gestão organiza os contatos e as campanhas.',
            },
            {
              title: 'project-photon',
              description:
                'As APIs Node.js atendem contatos e campanhas, com persistência em MongoDB.',
            },
            {
              title: 'Envio e eventos',
              description:
                'Bull e Redis processam envios pelo Amazon SES; o Amazon SNS fornece notificações de eventos de entrega.',
            },
          ],
          decisions: [
            {
              title: 'Frontend e backend separados',
              description:
                'O frontend Angular público se comunica com o project-photon, que concentra APIs, persistência e integrações com os serviços de e-mail.',
            },
            {
              title: 'Envio de e-mails por filas',
              description:
                'Bull e Redis processam os envios em segundo plano, separando a gestão das campanhas do trabalho de enviar os e-mails.',
            },
            {
              title: 'Integração de eventos de entrega',
              description:
                'O Amazon SES realiza os envios, enquanto as notificações do Amazon SNS disponibilizam os eventos de entrega ao backend.',
            },
          ],
          outcome:
            'Ferramenta que reúne gestão de contatos e campanhas, envio de e-mails por filas e notificações de eventos de entrega. O repositório público do frontend permite conhecer o código da interface.',
        },
      },
    },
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

export const detailedProjects = allProjects.filter(
  (project): project is DetailedProject => !!project.details,
);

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
