import { Localized } from './profile';
import type { ProjectCategory } from './projects';

interface Copy {
  skip: string;
  nav: {
    projects: string;
    experience: string;
    about: string;
    contact: string;
    menu: string;
  };
  controls: { language: string; dark: string; light: string };
  hero: {
    eyebrow: string;
    lineOne: string;
    lineTwo: string;
    accent: string;
    intro: string;
    primary: string;
    secondary: string;
    since: string;
    ownership: string;
    toolkit: string;
  };
  diagram: { label: string; app: string; api: string; cloud: string; footer: string };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    ownership: string;
    private: string;
    source: string;
    details: string;
    preview: string;
    technologies: string;
    frontendTechnologies: string;
    categories: Record<ProjectCategory, string>;
    crmSubtitle: string;
    emailSubtitle: string;
    reservaeSubtitle: string;
  };
  backends: {
    title: string;
    intro: string;
    link: string;
    application: string;
    technologies: string;
  };
  integrations: {
    title: string;
    flow: string;
    frontend: string;
    mainBackend: string;
    services: string;
  };
  catalog: {
    title: string;
    intro: string;
    filter: string;
    all: string;
    countSingular: string;
    count: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    role: string;
    dates: string;
    bullets: string[];
    ownership: string;
    frontend: string;
    backend: string;
    cloud: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraph: string;
    application: string;
    applicationText: string;
    infrastructure: string;
    infrastructureText: string;
    practical: string;
    practicalText: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    github: string;
    githubDescription: string;
    linkedin: string;
  };
  footer: { built: string; back: string };
  projectDetails: {
    eyebrow: string;
    back: string;
    role: string;
    challenge: string;
    contributions: string;
    architecture: string;
    flow: string;
    decisions: string;
    outcome: string;
    next: string;
    contact: string;
  };
  seo: { title: string; description: string };
}

export const copy: Localized<Copy> = {
  en: {
    skip: 'Skip to content',
    nav: {
      projects: 'Work',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact',
      menu: 'Open navigation',
    },
    controls: {
      language: 'Choose language',
      dark: 'Switch to dark theme',
      light: 'Switch to light theme',
    },
    hero: {
      eyebrow: 'Full-stack software engineer · Cloud & DevOps',
      lineOne: 'From the first',
      lineTwo: 'line of code',
      accent: 'to the cloud.',
      intro:
        'I’m Henrique Mamprim. I build business software and the cloud infrastructure behind it — with ownership from end to end.',
      primary: 'Explore my work',
      secondary: 'Get in touch',
      since: 'Building since 2017',
      ownership: 'Code. Infrastructure. Ownership.',
      toolkit: 'Tools I work with',
    },
    diagram: {
      label: 'The whole picture',
      app: 'Application',
      api: 'Backend & data',
      cloud: 'Cloud infrastructure',
      footer: 'Design → Build → Operate',
    },
    projects: {
      eyebrow: '01 / Selected work',
      title: 'Built for the real world.',
      intro:
        'Professional systems and hands-on projects. A few highlights of what I build, connect and operate.',
      ownership: 'End-to-end development',
      private: 'Private professional code',
      source: 'Frontend source',
      details: 'View details',
      preview: 'Illustrative interface',
      technologies: 'Technologies',
      frontendTechnologies: 'Frontend technologies',
      categories: {
        web: 'Web applications',
        cms: 'Websites & CMS',
        desktop: 'Desktop applications',
        data: 'Data & automation',
        cloud: 'Infrastructure',
      },
      crmSubtitle: 'Business operations, connected.',
      emailSubtitle: 'Campaigns, without the chaos.',
      reservaeSubtitle: 'A place at the table.',
    },
    backends: {
      title: 'Backend & APIs.',
      intro: 'The APIs, databases and background jobs behind the featured applications.',
      link: 'Explore the backend',
      application: 'Backend for',
      technologies: 'Backend technologies',
    },
    integrations: {
      title: 'Data integrations',
      flow: 'Communication flow between the frontend, main backend and microservices',
      frontend: 'Frontend',
      mainBackend: 'Main backend',
      services: 'Microservices',
    },
    catalog: {
      title: 'All projects.',
      intro: 'Explore by solution type, with the technologies behind each project.',
      filter: 'Filter projects by solution type',
      all: 'All projects',
      countSingular: 'project',
      count: 'projects',
    },
    experience: {
      eyebrow: '02 / Experience',
      title: 'One engineer.\nThe whole picture.',
      intro:
        'I take responsibility beyond a single layer: understanding the business, developing the solution and keeping the infrastructure running.',
      role: 'Full-Stack Developer · Cloud & DevOps',
      dates: 'Aug 2017 — Present',
      bullets: [
        'Full ownership of a business CRM, its Angular frontend and Node.js / TypeScript backend.',
        'Modernization of legacy Delphi software and development of internal business tools.',
        'Creation and administration of AWS and Azure infrastructure, including EC2, RDS, SES and SNS integrations.',
      ],
      ownership: 'Sole developer · Application to infrastructure',
      frontend: 'Frontend engineering',
      backend: 'Backend & data',
      cloud: 'Cloud & DevOps',
    },
    about: {
      eyebrow: '03 / How I work',
      title: 'Software is more\nthan the code.',
      paragraph:
        'I’m a full-stack developer with a practical approach to business software. My experience spans interfaces, APIs, databases and the cloud environments that bring them together.',
      application: 'Build the application',
      applicationText: 'Interfaces, APIs and business rules designed to work together.',
      infrastructure: 'Own the infrastructure',
      infrastructureText: 'Hands-on creation and administration of AWS and Azure environments.',
      practical: 'Keep it practical',
      practicalText:
        'Technology choices grounded in the problem and the people using the software.',
    },
    contact: {
      eyebrow: '04 / What’s next',
      title: 'Let’s build\nsomething useful.',
      text: 'Looking for a full-stack engineer who can connect the application and the infrastructure? Let’s talk.',
      github: 'Explore GitHub',
      githubDescription: 'Explore my public code, projects and experiments.',
      linkedin: 'Let’s talk on LinkedIn',
    },
    footer: { built: 'Built with Angular, Material & Tailwind CSS.', back: 'Back to top' },
    projectDetails: {
      eyebrow: 'Project case study',
      back: 'Back to projects',
      role: 'My role',
      challenge: 'The challenge',
      contributions: 'What I developed',
      architecture: 'Architecture & technologies',
      flow: 'Application architecture overview',
      decisions: 'Technical decisions',
      outcome: 'The solution delivered',
      next: 'Explore the other case study',
      contact: 'Talk about a project',
    },
    seo: {
      title: 'Henrique Mamprim — Full-Stack Engineer | Cloud & DevOps',
      description:
        'Henrique Mamprim’s portfolio. Full-stack engineering with Angular, TypeScript and Node.js, plus hands-on AWS and Azure infrastructure. Explore professional and academic projects.',
    },
  },
  'pt-br': {
    skip: 'Pular para o conteúdo',
    nav: {
      projects: 'Projetos',
      experience: 'Experiência',
      about: 'Sobre',
      contact: 'Contato',
      menu: 'Abrir navegação',
    },
    controls: {
      language: 'Escolher idioma',
      dark: 'Ativar tema escuro',
      light: 'Ativar tema claro',
    },
    hero: {
      eyebrow: 'Desenvolvedor full stack · Cloud e DevOps',
      lineOne: 'Da primeira',
      lineTwo: 'linha de código',
      accent: 'até a nuvem.',
      intro:
        'Sou Henrique Mamprim. Desenvolvo sistemas de negócio e a infraestrutura cloud que os sustenta — com responsabilidade de ponta a ponta.',
      primary: 'Conheça os projetos',
      secondary: 'Entrar em contato',
      since: 'Desenvolvendo desde 2017',
      ownership: 'Código. Infraestrutura. Responsabilidade.',
      toolkit: 'Tecnologias do dia a dia',
    },
    diagram: {
      label: 'Uma visão completa',
      app: 'Aplicação',
      api: 'Backend e dados',
      cloud: 'Infraestrutura cloud',
      footer: 'Planejar → Construir → Operar',
    },
    projects: {
      eyebrow: '01 / Projetos em destaque',
      title: 'Feito para o mundo real.',
      intro:
        'Sistemas profissionais e projetos práticos. Um pouco do que desenvolvo, conecto e opero.',
      ownership: 'Desenvolvimento ponta a ponta',
      private: 'Código profissional privado',
      source: 'Código do frontend',
      details: 'Ver detalhes',
      preview: 'Interface ilustrativa',
      technologies: 'Tecnologias',
      frontendTechnologies: 'Tecnologias do frontend',
      categories: {
        web: 'Aplicações web',
        cms: 'Sites e CMS',
        desktop: 'Aplicações desktop',
        data: 'Dados e automação',
        cloud: 'Infraestrutura',
      },
      crmSubtitle: 'A operação, conectada.',
      emailSubtitle: 'Campanhas, sem complicação.',
      reservaeSubtitle: 'Um lugar à mesa.',
    },
    backends: {
      title: 'Backend e APIs.',
      intro: 'As APIs, os bancos de dados e as filas por trás das aplicações em destaque.',
      link: 'Conheça o backend',
      application: 'Backend do',
      technologies: 'Tecnologias do backend',
    },
    integrations: {
      title: 'Integrações de dados',
      flow: 'Fluxo de comunicação entre frontend, backend principal e microsserviços',
      frontend: 'Frontend',
      mainBackend: 'Backend principal',
      services: 'Microsserviços',
    },
    catalog: {
      title: 'Todos os projetos.',
      intro: 'Explore por tipo de solução e conheça as tecnologias de cada projeto.',
      filter: 'Filtrar projetos por tipo de solução',
      all: 'Todos os projetos',
      countSingular: 'projeto',
      count: 'projetos',
    },
    experience: {
      eyebrow: '02 / Experiência',
      title: 'Um desenvolvedor.\nUma visão completa.',
      intro:
        'Minha responsabilidade vai além de uma camada: entender o negócio, desenvolver a solução e manter a infraestrutura funcionando.',
      role: 'Desenvolvedor Full Stack · Cloud e DevOps',
      dates: 'Ago 2017 — Atual',
      bullets: [
        'Responsabilidade integral por um CRM empresarial, seu frontend Angular e backend Node.js / TypeScript.',
        'Modernização de sistemas legados em Delphi e desenvolvimento de ferramentas internas.',
        'Criação e administração de infraestrutura AWS e Azure, incluindo EC2, RDS e integrações com SES e SNS.',
      ],
      ownership: 'Desenvolvedor único · Da aplicação à infraestrutura',
      frontend: 'Engenharia de frontend',
      backend: 'Backend e dados',
      cloud: 'Cloud e DevOps',
    },
    about: {
      eyebrow: '03 / Como trabalho',
      title: 'Software vai além\ndo código.',
      paragraph:
        'Sou desenvolvedor full stack com uma abordagem prática para sistemas de negócio. Minha experiência conecta interfaces, APIs, bancos de dados e os ambientes cloud que fazem tudo funcionar.',
      application: 'Construir a aplicação',
      applicationText: 'Interfaces, APIs e regras de negócio pensadas para funcionar em conjunto.',
      infrastructure: 'Cuidar da infraestrutura',
      infrastructureText: 'Criação e administração prática de ambientes na AWS e no Azure.',
      practical: 'Manter o foco no problema',
      practicalText:
        'Escolhas técnicas orientadas pelo contexto e pelas pessoas que usam o sistema.',
    },
    contact: {
      eyebrow: '04 / Próximos passos',
      title: 'Vamos construir\nalgo útil.',
      text: 'Buscando um desenvolvedor full stack que conecta aplicação e infraestrutura? Vamos conversar.',
      github: 'Explore o GitHub',
      githubDescription: 'Conheça meu código público, projetos e experimentos.',
      linkedin: 'Conversar no LinkedIn',
    },
    footer: { built: 'Feito com Angular, Material e Tailwind CSS.', back: 'Voltar ao topo' },
    projectDetails: {
      eyebrow: 'Estudo de caso',
      back: 'Voltar aos projetos',
      role: 'Minha participação',
      challenge: 'O desafio',
      contributions: 'O que desenvolvi',
      architecture: 'Arquitetura e tecnologias',
      flow: 'Visão geral da arquitetura da aplicação',
      decisions: 'Decisões técnicas',
      outcome: 'A solução entregue',
      next: 'Conheça o outro estudo de caso',
      contact: 'Conversar sobre um projeto',
    },
    seo: {
      title: 'Henrique Mamprim — Full Stack | Cloud e DevOps',
      description:
        'Portfólio de Henrique Mamprim. Desenvolvimento full stack com Angular, TypeScript e Node.js e infraestrutura AWS e Azure. Conheça projetos profissionais e acadêmicos.',
    },
  },
};
