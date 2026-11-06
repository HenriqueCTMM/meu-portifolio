import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { copy } from '../../content/copy';
import { Locale, profile } from '../../content/profile';
import {
  featuredProjects,
  otherProjects,
  ProjectCategory,
  skillGroups,
} from '../../content/projects';
import { Seo } from '../../core/seo';
import { Header } from '../../shared/header';
import { Footer } from '../../shared/footer';
import { Icon } from '../../shared/icon';
import { Architecture } from '../../shared/architecture';
import { ProjectPreview } from '../../shared/project-preview';

@Component({
  selector: 'app-portfolio',
  imports: [
    RouterLink,
    MatButtonModule,
    MatButtonToggleModule,
    Header,
    Footer,
    Icon,
    Architecture,
    ProjectPreview,
  ],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portfolio {
  readonly locale = input.required<Locale>();
  readonly text = computed(() => copy[this.locale()]);
  readonly profile = profile;
  readonly featured = featuredProjects;
  readonly skills = skillGroups;
  readonly filter = signal<'all' | ProjectCategory>('all');
  readonly categories = ['all', 'web', 'data', 'academic', 'cloud'] as const;
  readonly projects = computed(() =>
    otherProjects.filter(
      (project) => this.filter() === 'all' || project.category === this.filter(),
    ),
  );
  private readonly seo = inject(Seo);

  constructor() {
    effect(() => this.seo.update(this.locale()));
  }
}
