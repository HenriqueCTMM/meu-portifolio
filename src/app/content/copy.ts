import { Localized } from './profile';
import type { ProjectCategory, ProjectSourceKind } from './projects';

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
    sources: Record<ProjectSourceKind, string>;
    preview: string;
    technologies: string;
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
  integrations: { title: string };
  catalog: {
    title: string;
    intro: string;
    filter: string;
    all: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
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
      footer: 'Design, build and operate',
    },
    projects: {
      eyebrow: 'Selected work',
      title: 'Built for the real world.',
      intro:
        'Professional systems and hands-on projects. A few highlights of what I build, connect and operate.',
      ownership: 'End-to-end development',
      private: 'Private professional code',
      sources: {
        project: 'View on GitHub',
        frontend: 'Frontend source',
        backendVersion: 'Current version on GitHub',
      },
      preview: 'Illustrative interface',
      technologies: 'Technologies',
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
    },
    catalog: {
      title: 'All projects.',
      intro: 'Explore by solution type, with the technologies behind each project.',
      filter: 'Filter projects by solution type',
      all: 'All projects',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'One engineer.\nThe whole picture.',
      intro:
        'I take responsibility beyond a single layer: understanding the business, developing the solution and keeping the infrastructure running.',
      frontend: 'Frontend engineering',
      backend: 'Backend & data',
      cloud: 'Cloud & DevOps',
    },
    about: {
      eyebrow: 'How I work',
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
      eyebrow: 'What’s next',
      title: 'Let’s build\nsomething useful.',
      text: 'Looking for a full-stack engineer who can connect the application and the infrastructure? Let’s talk.',
      github: 'Explore GitHub',
      githubDescription: 'Explore my public code, projects and experiments.',
      linkedin: 'Let’s talk on LinkedIn',
    },
    footer: { built: 'Built with Angular, Material & Tailwind CSS.', back: 'Back to top' },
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
      footer: 'Planejar, construir e operar',
    },
    projects: {
      eyebrow: 'Projetos em destaque',
      title: 'Feito para o mundo real.',
      intro:
        'Sistemas profissionais e projetos práticos. Um pouco do que desenvolvo, conecto e opero.',
      ownership: 'Desenvolvimento ponta a ponta',
      private: 'Código profissional privado',
      sources: {
        project: 'Ver no GitHub',
        frontend: 'Código do frontend',
        backendVersion: 'Versão atual no GitHub',
      },
      preview: 'Interface ilustrativa',
      technologies: 'Tecnologias',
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
    },
    catalog: {
      title: 'Todos os projetos.',
      intro: 'Explore por tipo de solução e conheça as tecnologias de cada projeto.',
      filter: 'Filtrar projetos por tipo de solução',
      all: 'Todos os projetos',
    },
    experience: {
      eyebrow: 'Experiência',
      title: 'Um desenvolvedor.\nUma visão completa.',
      intro:
        'Minha responsabilidade vai além de uma camada: entender o negócio, desenvolver a solução e manter a infraestrutura funcionando.',
      frontend: 'Engenharia de frontend',
      backend: 'Backend e dados',
      cloud: 'Cloud e DevOps',
    },
    about: {
      eyebrow: 'Como trabalho',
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
      eyebrow: 'Próximos passos',
      title: 'Vamos construir\nalgo útil.',
      text: 'Buscando um desenvolvedor full stack que conecta aplicação e infraestrutura? Vamos conversar.',
      github: 'Explore o GitHub',
      githubDescription: 'Conheça meu código público, projetos e experimentos.',
      linkedin: 'Conversar no LinkedIn',
    },
    footer: { built: 'Feito com Angular, Material e Tailwind CSS.', back: 'Voltar ao topo' },
    seo: {
      title: 'Henrique Mamprim — Full Stack | Cloud e DevOps',
      description:
        'Portfólio de Henrique Mamprim. Desenvolvimento full stack com Angular, TypeScript e Node.js e infraestrutura AWS e Azure. Conheça projetos profissionais e acadêmicos.',
    },
  },
};
