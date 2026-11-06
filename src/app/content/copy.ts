import { Localized } from './profile';

interface Copy {
  skip: string;
  nav: {
    projects: string;
    experience: string;
    about: string;
    contact: string;
    resume: string;
    menu: string;
  };
  controls: { language: string; dark: string; light: string; back: string; print: string };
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
    academic: string;
    source: string;
    preview: string;
    crmSubtitle: string;
    emailSubtitle: string;
    reservaeSubtitle: string;
  };
  catalog: {
    title: string;
    intro: string;
    filter: string;
    all: string;
    web: string;
    data: string;
    academic: string;
    cloud: string;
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
    email: string;
    linkedin: string;
    pending: string;
  };
  footer: { built: string; back: string };
  resume: {
    label: string;
    title: string;
    summary: string;
    experience: string;
    skills: string;
    projects: string;
    responsibility: string;
    contactPending: string;
    extension: string;
  };
  seo: { title: string; description: string; resumeTitle: string; resumeDescription: string };
}

export const copy: Localized<Copy> = {
  en: {
    skip: 'Skip to content',
    nav: {
      projects: 'Work',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact',
      resume: 'Résumé',
      menu: 'Open navigation',
    },
    controls: {
      language: 'Choose language',
      dark: 'Switch to dark theme',
      light: 'Switch to light theme',
      back: 'Back to portfolio',
      print: 'Print / Save as PDF',
    },
    hero: {
      eyebrow: 'Full-stack software engineer · Cloud & DevOps',
      lineOne: 'From the first',
      lineTwo: 'line of code',
      accent: 'to the cloud.',
      intro:
        'I’m Henrique Mamprim. I build business software and the cloud infrastructure behind it — with ownership from end to end.',
      primary: 'Explore my work',
      secondary: 'View résumé',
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
      academic: 'University extension',
      source: 'Frontend source',
      preview: 'Illustrative interface',
      crmSubtitle: 'Business operations, connected.',
      emailSubtitle: 'Campaigns, without the chaos.',
      reservaeSubtitle: 'A place at the table.',
    },
    catalog: {
      title: 'More things I’ve built.',
      intro: 'Different problems. The same hands-on approach.',
      filter: 'Filter projects',
      all: 'All projects',
      web: 'Apps & web',
      data: 'Data & automation',
      academic: 'Academic',
      cloud: 'Cloud labs',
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
      github: 'Find me on GitHub',
      email: 'Email',
      linkedin: 'LinkedIn',
      pending: 'Contact details coming soon',
    },
    footer: { built: 'Built with Angular, Material & Tailwind CSS.', back: 'Back to top' },
    resume: {
      label: 'Professional résumé',
      title: 'Full-Stack Software Engineer | Cloud & DevOps',
      summary:
        'Full-stack developer with professional experience since 2017, building business applications and administering cloud infrastructure. Hands-on ownership of Angular frontends, Node.js backends, integrations, databases, and AWS / Azure environments.',
      experience: 'Professional experience',
      skills: 'Technical skills',
      projects: 'Selected projects',
      responsibility: 'Sole developer · Development and infrastructure',
      contactPending: 'Email and LinkedIn will be added soon.',
      extension: 'University extension project',
    },
    seo: {
      title: 'Henrique Mamprim — Full-Stack Engineer | Cloud & DevOps',
      description:
        'Henrique Mamprim’s portfolio. Full-stack engineering with Angular, TypeScript and Node.js, plus hands-on AWS and Azure infrastructure. Explore professional and academic projects.',
      resumeTitle: 'Résumé — Henrique Mamprim | Full-Stack & Cloud',
      resumeDescription:
        'Professional résumé of Henrique Mamprim: full-stack development, Angular, Node.js, AWS, Azure and DevOps. Experience since 2017.',
    },
  },
  'pt-br': {
    skip: 'Pular para o conteúdo',
    nav: {
      projects: 'Projetos',
      experience: 'Experiência',
      about: 'Sobre',
      contact: 'Contato',
      resume: 'Currículo',
      menu: 'Abrir navegação',
    },
    controls: {
      language: 'Escolher idioma',
      dark: 'Ativar tema escuro',
      light: 'Ativar tema claro',
      back: 'Voltar ao portfólio',
      print: 'Imprimir / Salvar em PDF',
    },
    hero: {
      eyebrow: 'Desenvolvedor full stack · Cloud e DevOps',
      lineOne: 'Da primeira',
      lineTwo: 'linha de código',
      accent: 'até a nuvem.',
      intro:
        'Sou Henrique Mamprim. Desenvolvo sistemas de negócio e a infraestrutura cloud que os sustenta — com responsabilidade de ponta a ponta.',
      primary: 'Conheça os projetos',
      secondary: 'Ver currículo',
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
      academic: 'Extensão universitária',
      source: 'Código do frontend',
      preview: 'Interface ilustrativa',
      crmSubtitle: 'A operação, conectada.',
      emailSubtitle: 'Campanhas, sem complicação.',
      reservaeSubtitle: 'Um lugar à mesa.',
    },
    catalog: {
      title: 'Outras ideias que viraram código.',
      intro: 'Problemas diferentes. A mesma abordagem prática.',
      filter: 'Filtrar projetos',
      all: 'Todos os projetos',
      web: 'Apps e web',
      data: 'Dados e automação',
      academic: 'Acadêmicos',
      cloud: 'Labs de cloud',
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
      github: 'Me encontre no GitHub',
      email: 'E-mail',
      linkedin: 'LinkedIn',
      pending: 'Dados de contato em breve',
    },
    footer: { built: 'Feito com Angular, Material e Tailwind CSS.', back: 'Voltar ao topo' },
    resume: {
      label: 'Currículo profissional',
      title: 'Desenvolvedor Full Stack | Cloud e DevOps',
      summary:
        'Desenvolvedor full stack com experiência profissional desde 2017, construindo sistemas de negócio e administrando infraestrutura cloud. Atuação direta em frontends Angular, backends Node.js, integrações, bancos de dados e ambientes AWS / Azure.',
      experience: 'Experiência profissional',
      skills: 'Competências técnicas',
      projects: 'Projetos selecionados',
      responsibility: 'Desenvolvedor único · Desenvolvimento e infraestrutura',
      contactPending: 'E-mail e LinkedIn serão adicionados em breve.',
      extension: 'Projeto de extensão universitária',
    },
    seo: {
      title: 'Henrique Mamprim — Full Stack | Cloud e DevOps',
      description:
        'Portfólio de Henrique Mamprim. Desenvolvimento full stack com Angular, TypeScript e Node.js e infraestrutura AWS e Azure. Conheça projetos profissionais e acadêmicos.',
      resumeTitle: 'Currículo — Henrique Mamprim | Full Stack e Cloud',
      resumeDescription:
        'Currículo profissional de Henrique Mamprim: desenvolvimento full stack, Angular, Node.js, AWS, Azure e DevOps. Experiência desde 2017.',
    },
  },
};
