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
import { experience } from '../../content/experience';
import { Locale, profile } from '../../content/profile';
import {
  allProjects,
  featuredProjects,
  projectCategories,
  ProjectCategory,
  skillGroups,
} from '../../content/projects';
import { Seo } from '../../core/seo';
import { Header } from '../../shared/header';
import { Footer } from '../../shared/footer';
import { Icon } from '../../shared/icon';
import { Architecture } from '../../shared/architecture';
import { ProjectPreview } from '../../shared/project-preview';
import { BackendIntegrations } from '../../shared/backend-integrations';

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
    BackendIntegrations,
  ],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portfolio {
  readonly locale = input.required<Locale>();
  readonly text = computed(() => copy[this.locale()]);
  readonly profile = profile;
  readonly experience = experience;
  readonly featured = featuredProjects;
  readonly backends = featuredProjects.flatMap(({ id, name, backend, sources }) =>
    backend
      ? [
          {
            projectId: id,
            projectName: name,
            ...backend,
            source: sources?.find(({ kind }) => kind === 'backendVersion'),
          },
        ]
      : [],
  );
  readonly skills = skillGroups;
  readonly filter = signal<'all' | ProjectCategory>('all');
  readonly categories = projectCategories;
  readonly categoryIcons: Record<ProjectCategory, string> = {
    web: 'code',
    cms: 'browser',
    desktop: 'monitor',
    data: 'database',
    cloud: 'cloud',
  };
  readonly projects = computed(() =>
    allProjects.filter((project) => this.filter() === 'all' || project.category === this.filter()),
  );
  private readonly seo = inject(Seo);

  constructor() {
    effect(() => this.seo.update(this.locale()));
  }
}
