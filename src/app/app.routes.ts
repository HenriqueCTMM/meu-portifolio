import { Routes } from '@angular/router';

const portfolio = () => import('./pages/portfolio/portfolio').then((m) => m.Portfolio);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en' },
  { path: 'en', loadComponent: portfolio, data: { locale: 'en' } },
  { path: 'pt-br', loadComponent: portfolio, data: { locale: 'pt-br' } },
  { path: '**', redirectTo: 'en' },
];
