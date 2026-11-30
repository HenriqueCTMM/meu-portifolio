import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { copy } from '../content/copy';
import { Locale, Localized, pageUrl, profile } from '../content/profile';

interface PageMetadata {
  title: string;
  description: string;
  paths: Localized<string>;
}

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  update(locale: Locale, page?: PageMetadata): void {
    const text = page ?? copy[locale].seo;
    const { title, description } = text;
    const localizedUrl = (language: Locale) =>
      page
        ? new URL(page.paths[language].replace(/^\//, '') + '/', profile.siteUrl).href
        : pageUrl(language);
    const canonical = localizedUrl(locale);
    this.document.documentElement.lang = locale === 'en' ? 'en' : 'pt-BR';
    this.title.setTitle(title);
    for (const [name, content] of Object.entries({
      description,
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': new URL('social-card.png', profile.siteUrl).href,
    })) {
      this.meta.updateTag({ name, content });
    }
    for (const [property, content] of Object.entries({
      'og:title': title,
      'og:description': description,
      'og:type': 'website',
      'og:url': canonical,
      'og:locale': locale === 'en' ? 'en_US' : 'pt_BR',
      'og:image': new URL('social-card.png', profile.siteUrl).href,
      'og:image:alt': 'Henrique Mamprim — Full-Stack Software Engineer | Cloud & DevOps',
    })) {
      this.meta.updateTag({ property, content });
    }
    this.document.head
      .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());
    this.link({ rel: 'canonical', href: canonical });
    this.link({ rel: 'alternate', hreflang: 'en', href: localizedUrl('en') });
    this.link({ rel: 'alternate', hreflang: 'pt-BR', href: localizedUrl('pt-br') });
    this.link({ rel: 'alternate', hreflang: 'x-default', href: localizedUrl('en') });
    let structuredData = this.document.getElementById('profile-schema');
    if (!structuredData) {
      structuredData = this.document.createElement('script');
      structuredData.id = 'profile-schema';
      structuredData.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      url: pageUrl(locale),
      jobTitle: profile.title[locale],
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: [
        'Angular',
        'TypeScript',
        'Node.js',
        'AWS',
        'Microsoft Azure',
        'Cloud infrastructure',
      ],
    });
  }

  private link(attributes: Record<string, string>): void {
    const element = this.document.createElement('link');
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    this.document.head.appendChild(element);
  }
}
