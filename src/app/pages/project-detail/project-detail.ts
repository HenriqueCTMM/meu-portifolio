import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { copy } from '../../content/copy';
import { Locale, profile, projectPath } from '../../content/profile';
import { DetailedProject, detailedProjects } from '../../content/projects';
import { Seo } from '../../core/seo';
import { Header } from '../../shared/header';
import { Footer } from '../../shared/footer';
import { Icon } from '../../shared/icon';
import { ProjectPreview } from '../../shared/project-preview';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, MatButtonModule, Header, Footer, Icon, ProjectPreview],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  readonly locale = input.required<Locale>();
  readonly project = input.required<DetailedProject>();
  readonly text = computed(() => copy[this.locale()]);
  readonly content = computed(() => this.project().details.content[this.locale()]);
  readonly projectPath = projectPath;
  readonly path = computed(() => projectPath(this.locale(), this.project().details.slug));
  readonly other = computed(() =>
    detailedProjects.find((project) => project.id !== this.project().id),
  );
  private readonly seo = inject(Seo);

  constructor() {
    effect(() => {
      const project = this.project();
      this.seo.update(this.locale(), {
        title: `${project.name} — ${this.text().projectDetails.eyebrow} | ${profile.name}`,
        description: this.content().summary,
        paths: {
          en: projectPath('en', project.details.slug),
          'pt-br': projectPath('pt-br', project.details.slug),
        },
      });
    });
  }
}
