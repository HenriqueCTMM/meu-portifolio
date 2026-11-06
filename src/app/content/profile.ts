import siteConfig from '../../../site.config.json';

export type Locale = 'en' | 'pt-br';
export type Localized<T> = Record<Locale, T>;

declare const __SITE_URL__: string;

const deploymentUrl = typeof __SITE_URL__ === 'string' ? __SITE_URL__ : siteConfig.url;
const github = new URL('https://github.com/HenriqueCTMM');

// Add the real contact details here when ready. Null keeps placeholders non-interactive.
export const profile = {
  name: 'Henrique Mamprim',
  initials: 'hm',
  github: github.href,
  githubLabel: github.hostname + github.pathname,
  email: null as string | null,
  linkedin: null as string | null,
  company: 'CityCorp',
  startDate: '2017-08',
  siteUrl: `${deploymentUrl.replace(/\/+$/, '')}/`,
  technologies: ['Angular', 'TypeScript', 'Node.js', 'AWS', 'Azure'],
};

export function pageUrl(locale: Locale, resume = false): string {
  return new URL(`${locale}/${resume ? 'resume/' : ''}`, profile.siteUrl).href;
}
