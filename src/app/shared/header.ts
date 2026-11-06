import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { copy } from '../content/copy';
import { Locale, profile } from '../content/profile';
import { Theme } from '../core/theme';
import { Icon } from './icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, MatButtonModule, MatMenuModule, MatTooltipModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <a class="skip-link" [href]="skipHref()" (click)="skipToMain($event)">{{
      text().skip
    }}</a>
    <header class="site-header">
      <div class="page-width header-inner">
        <a
          class="wordmark"
          [routerLink]="['/', locale()]"
          [attr.aria-label]="profile.name + ' — ' + (locale() === 'en' ? 'Home' : 'Início')"
          >hm<span>.</span></a
        >
        <nav
          class="desktop-nav"
          [attr.aria-label]="locale() === 'en' ? 'Main navigation' : 'Navegação principal'"
        >
          <a [routerLink]="['/', locale()]" fragment="projects">{{ text().nav.projects }}</a>
          <a [routerLink]="['/', locale()]" fragment="experience">{{ text().nav.experience }}</a>
          <a [routerLink]="['/', locale()]" fragment="about">{{ text().nav.about }}</a>
          <a [routerLink]="['/', locale()]" fragment="contact">{{ text().nav.contact }}</a>
        </nav>
        <div class="header-actions">
          <nav class="language-switch" [attr.aria-label]="text().controls.language">
            <a
              [routerLink]="languagePath('en')"
              lang="en"
              [attr.aria-current]="locale() === 'en' ? 'true' : null"
              >EN</a
            >
            <span aria-hidden="true">/</span>
            <a
              [routerLink]="languagePath('pt-br')"
              lang="pt-BR"
              [attr.aria-current]="locale() === 'pt-br' ? 'true' : null"
              >PT</a
            >
          </nav>
          <button
            mat-icon-button
            class="theme-button"
            (click)="theme.toggle()"
            [attr.aria-label]="themeLabel()"
            [matTooltip]="themeLabel()"
          >
            <app-icon [name]="theme.current() === 'light' ? 'moon' : 'sun'" />
          </button>
          <a mat-stroked-button class="header-resume" [routerLink]="['/', locale(), 'resume']"
            >{{ text().nav.resume }} <app-icon name="arrow-up-right"
          /></a>
          <button
            mat-icon-button
            class="mobile-menu"
            [matMenuTriggerFor]="menu"
            [attr.aria-label]="text().nav.menu"
          >
            <app-icon name="menu" />
          </button>
          <mat-menu #menu="matMenu">
            <a mat-menu-item [routerLink]="['/', locale()]" fragment="projects">{{
              text().nav.projects
            }}</a>
            <a mat-menu-item [routerLink]="['/', locale()]" fragment="experience">{{
              text().nav.experience
            }}</a>
            <a mat-menu-item [routerLink]="['/', locale()]" fragment="about">{{
              text().nav.about
            }}</a>
            <a mat-menu-item [routerLink]="['/', locale()]" fragment="contact">{{
              text().nav.contact
            }}</a>
            <a mat-menu-item [routerLink]="['/', locale(), 'resume']">{{ text().nav.resume }}</a>
          </mat-menu>
        </div>
      </div>
    </header>`,
})
export class Header {
  readonly profile = profile;
  readonly locale = input.required<Locale>();
  readonly resumeView = input(false);
  readonly text = computed(() => copy[this.locale()]);
  readonly theme = inject(Theme);
  private readonly document = inject(DOCUMENT);
  readonly themeLabel = computed(() =>
    this.theme.current() === 'light' ? this.text().controls.dark : this.text().controls.light,
  );
  readonly skipHref = computed(() => `${this.locale()}${this.resumeView() ? '/resume' : ''}#main`);
  languagePath(locale: Locale): string[] {
    return this.resumeView() ? ['/', locale, 'resume'] : ['/', locale];
  }
  skipToMain(event: Event): void {
    event.preventDefault();
    const main = this.document.getElementById('main');
    main?.focus({ preventScroll: true });
    main?.scrollIntoView({ block: 'start' });
  }
}
