import { Routes } from '@angular/router';

const portfolio = () => import('./pages/portfolio/portfolio').then((m) => m.Portfolio);
const resume = () => import('./pages/resume/resume').then((m) => m.Resume);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  { path: 'en', loadComponent: portfolio, data: { locale: 'en' } },
  { path: 'pt-br', loadComponent: portfolio, data: { locale: 'pt-br' } },
  { path: 'en/resume', loadComponent: resume, data: { locale: 'en' } },
  { path: 'pt-br/resume', loadComponent: resume, data: { locale: 'pt-br' } },
  { path: '**', redirectTo: 'en' },
];
