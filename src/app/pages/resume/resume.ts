import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { copy } from '../../content/copy';
import { Locale, pageUrl, profile } from '../../content/profile';
import { featuredProjects, skillGroups } from '../../content/projects';
import { Seo } from '../../core/seo';
import { Header } from '../../shared/header';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-resume',
  imports: [RouterLink, MatButtonModule, Header, Icon],
  templateUrl: './resume.html',
  styleUrl: './resume.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Resume {
  readonly locale = input.required<Locale>();
  readonly text = computed(() => copy[this.locale()]);
  readonly profile = profile;
  readonly projects = featuredProjects;
  readonly skills = skillGroups;
  readonly portfolioUrl = computed(() => pageUrl(this.locale()));
  private readonly document = inject(DOCUMENT);
  private readonly seo = inject(Seo);

  constructor() {
    effect(() => this.seo.update(this.locale(), true));
  }
  print(): void {
    this.document.defaultView?.print();
  }
}
