import { Routes } from '@angular/router';
import { detailedProjects } from './content/projects';
import { Locale, projectPath } from './content/profile';

const portfolio = () => import('./pages/portfolio/portfolio').then((m) => m.Portfolio);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  { path: 'en', loadComponent: portfolio, data: { locale: 'en' } },
  { path: 'pt-br', loadComponent: portfolio, data: { locale: 'pt-br' } },
  ...detailedProjects.flatMap((project) =>
    (['en', 'pt-br'] as const).map((locale: Locale) => ({
      path: projectPath(locale, project.details.slug).slice(1),
      loadComponent: () =>
        import('./pages/project-detail/project-detail').then((m) => m.ProjectDetail),
      data: { locale, project },
    })),
  ),
  { path: '**', redirectTo: 'en' },
];
