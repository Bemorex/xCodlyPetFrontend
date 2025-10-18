import { Routes } from '@angular/router';
import { apiAuthGuard, apiPublicGuard } from './core/guards/api-auth';

export const routes: Routes = [
  {
    path: 'welcome',
    loadComponent: () =>
      import('./pages/welcome/container/component').then((m) => m.WelcomeComponent),
    canActivate: [apiPublicGuard],
  },
  {
    path: 'auth',
    loadComponent: () => import('./pages/auth/container/component').then((m) => m.default),
    canActivate: [apiPublicGuard],
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/container/component').then((m) => m.default),
    canActivate: [apiAuthGuard],
  },

  {
    path: 'pets',
    canActivate: [apiAuthGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/listPet/container/component').then((m) => m.default),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/registerPet/container/component').then((m) => m.default),
      },

      {
        path: ':petId',
        loadComponent: () => import('./pages/detailPet/container/component').then((m) => m.default),
      },
      {
        path: ':petId/edit',
        loadComponent: () =>
          import('./pages/registerPet/container/component').then((m) => m.default),
      },
    ],
  },

  {
    path: 'reports',
    canActivate: [apiAuthGuard],
    children: [
      {
        path: 'create/:petId',
        loadComponent: () => import('./pages/reportPet/container/component').then((m) => m.default),
      },
    ],
  },
  { path: '', redirectTo: '/auth', pathMatch: 'full' },
  { path: '**', redirectTo: '/auth' },
];
