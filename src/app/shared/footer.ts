import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { copy } from '../content/copy';
import { Locale, profile } from '../content/profile';
import { Icon } from './icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <footer class="site-footer page-width">
    <a
      class="wordmark"
      [routerLink]="['/', locale()]"
      [attr.aria-label]="profile.name + ' — ' + (locale() === 'en' ? 'Home' : 'Início')"
      >hm<span>.</span></a
    >
    <p>
      © {{ year }} {{ profile.name }} <span class="footer-divider">/</span>
      {{ text().footer.built }}
    </p>
    <a class="back-top" [routerLink]="pagePath() ?? '/' + locale()" fragment="top"
      >{{ text().footer.back }} <app-icon name="arrow-up"
    /></a>
  </footer>`,
})
export class Footer {
  readonly profile = profile;
  readonly locale = input.required<Locale>();
  readonly pagePath = input<string>();
  readonly text = computed(() => copy[this.locale()]);
  readonly year = new Date().getFullYear();
}
