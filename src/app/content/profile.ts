import siteConfig from '../../../site.config.json';

export type Locale = 'en' | 'pt-br';
export type Localized<T> = Record<Locale, T>;

declare const __SITE_URL__: string;

const deploymentUrl = typeof __SITE_URL__ === 'string' ? __SITE_URL__ : siteConfig.url;
const github = new URL('https://github.com/HenriqueCTMM');

// An optional email is only displayed when a real address is provided.
export const profile = {
  name: 'Henrique Mamprim',
  initials: 'hm',
  title: {
    en: 'Full-Stack Software Engineer | Cloud & DevOps',
    'pt-br': 'Desenvolvedor Full Stack | Cloud e DevOps',
  },
  github: github.href,
  githubLabel: github.hostname + github.pathname,
  email: null as string | null,
  linkedin: 'https://www.linkedin.com/in/henrique-mamprim-220610247/',
  company: 'CityCorp',
  startDate: '2017-08',
  siteUrl: `${deploymentUrl.replace(/\/+$/, '')}/`,
  technologies: ['Angular', 'TypeScript', 'Node.js', 'AWS', 'Azure'],
};

export function pageUrl(locale: Locale): string {
  return new URL(`${locale}/`, profile.siteUrl).href;
}

export function projectPath(locale: Locale, slug: string): string {
  return `/${locale}/${locale === 'en' ? 'projects' : 'projetos'}/${slug}`;
}
