import type { Localized } from './profile';

interface ExperienceRole {
  title: string;
  period: Localized<string>;
  summary: Localized<string>;
  responsibilities: Localized<readonly string[]>;
}

export const experience: {
  company: string;
  workplace: Localized<string>;
  roles: readonly ExperienceRole[];
} = {
  company: 'CityCorp - Gestão em Vendas Industriais',
  workplace: {
    en: 'Full-time · Campinas, São Paulo, Brazil · Hybrid',
    'pt-br': 'Tempo integral · Campinas, São Paulo, Brasil · Híbrido',
  },
  roles: [
    {
      title: 'Senior Full Stack Software Engineer',
      period: { en: 'Jul 2024 — Present', 'pt-br': 'Jul 2024 — Atual' },
      summary: {
        en: 'I work across the software lifecycle, from architecture and development to deployment and cloud infrastructure.',
        'pt-br':
          'Atuação em todo o ciclo de vida do software, abrangendo arquitetura, desenvolvimento, implantação e infraestrutura em nuvem.',
      },
      responsibilities: {
        en: [
          'Full-stack development with Angular, TypeScript, and Node.js.',
          'Building REST APIs with Express and Prisma ORM.',
          'Designing microservices and distributed systems.',
          'Integrating and processing data.',
          'Asynchronous processing with Redis and BullMQ.',
          'Integrating generative AI APIs and Server-Sent Events (SSE).',
          'Cloud computing and cloud migration on AWS and Microsoft Azure.',
          'Containerizing applications with Docker.',
          'Managing servers and reverse proxies with NGINX.',
          'Automating infrastructure and backup routines.',
          'Working with SQL Server, MySQL, PostgreSQL, and MongoDB.',
          'Software architecture, system design, and application security.',
          'Improving software performance, scalability, and maintainability.',
        ],
        'pt-br': [
          'Desenvolvimento Full Stack com Angular, TypeScript e Node.js.',
          'Desenvolvimento de APIs REST com Express e Prisma ORM.',
          'Arquitetura de microsserviços e sistemas distribuídos.',
          'Integração e processamento de dados.',
          'Processamento assíncrono com Redis e BullMQ.',
          'Integração de APIs de inteligência artificial generativa e Server-Sent Events (SSE).',
          'Cloud Computing e Cloud Migration — AWS e Microsoft Azure.',
          'Conteinerização de aplicações com Docker.',
          'Administração de servidores e proxy reverso com NGINX.',
          'Automação de infraestrutura e rotinas de backup.',
          'Bancos de dados SQL Server, MySQL, PostgreSQL e MongoDB.',
          'Software Architecture, System Design e Application Security.',
          'Otimização de desempenho, escalabilidade e manutenibilidade de software.',
        ],
      },
    },
    {
      title: 'Full Stack Software Engineer',
      period: { en: 'Nov 2020 — Nov 2023', 'pt-br': 'Nov 2020 — Nov 2023' },
      summary: {
        en: 'I developed and modernized business applications as a full-stack engineer, taking on web development, API architecture, and cloud infrastructure.',
        'pt-br':
          'Atuação no desenvolvimento full stack e na modernização de aplicações corporativas, ampliando minhas responsabilidades para desenvolvimento web, arquitetura de APIs e infraestrutura em nuvem.',
      },
      responsibilities: {
        en: [
          'Developed and extended the platform with Angular and TypeScript.',
          'Modernized the backend by replacing Delphi with Node.js and TypeScript.',
          'Built REST APIs.',
          'Integrated relational databases.',
          'Set up and managed AWS infrastructure, including servers and Amazon RDS.',
          'Built an email platform integrated with Amazon SES.',
          'Built and customized corporate websites with WordPress.',
        ],
        'pt-br': [
          'Desenvolvimento e evolução da plataforma, utilizando Angular e TypeScript.',
          'Modernização do backend, substituindo Delphi por Node.js e TypeScript.',
          'Desenvolvimento de APIs REST.',
          'Integração com bancos de dados relacionais.',
          'Configuração e administração de infraestrutura AWS, incluindo servidores e Amazon RDS.',
          'Desenvolvimento de uma plataforma de envio de e-mails integrada ao Amazon SES.',
          'Desenvolvimento e customização de websites corporativos utilizando WordPress.',
        ],
      },
    },
    {
      title: 'Junior Developer',
      period: { en: 'Jul 2017 — 2020', 'pt-br': 'Jul 2017 — 2020' },
      summary: {
        en: 'I started my career in technical support and business software development, focusing on maintaining and extending a CRM built in Delphi.',
        'pt-br':
          'Iniciei minha trajetória profissional atuando no suporte técnico e no desenvolvimento de sistemas corporativos, com foco na manutenção e evolução de um CRM desenvolvido em Delphi.',
      },
      responsibilities: {
        en: [
          'Developed and maintained desktop applications with Delphi and Object Pascal.',
          'Implemented features and customizations for clients.',
          'Investigated and fixed bugs.',
          'Built internal tools for automation and data export.',
          'Developed the first web version of the CRM using AngularJS.',
          'Modernized the web application by migrating to Angular.',
        ],
        'pt-br': [
          'Desenvolvimento e manutenção de aplicações desktop utilizando Delphi e Object Pascal.',
          'Implementação de funcionalidades e customizações para clientes.',
          'Investigação e correção de bugs.',
          'Desenvolvimento de ferramentas internas de automação e exportação de dados.',
          'Desenvolvimento da primeira versão web do CRM utilizando AngularJS.',
          'Modernização da aplicação web com a migração para Angular.',
        ],
      },
    },
  ],
};
