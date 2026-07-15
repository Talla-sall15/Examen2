// Declaration des routes : login public, puis routes protegees dans le layout (AppShell)

import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { AppShell } from './core/layout/app-shell';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/pages/login-page/login-page').then((m) => m.LoginPage),
    title: 'Connexion - Gestion de stock',
  },
  {
    path: '',
    component: AppShell,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./products/pages/products-page/products-page').then((m) => m.ProductsPage),
        title: 'Produits - Gestion de stock',
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./categories/pages/categories-page/categories-page').then((m) => m.CategoriesPage),
        title: 'Categories - Gestion de stock',
      },
      {
        path: 'ventes',
        loadComponent: () => import('./sales/pages/sales-page/sales-page').then((m) => m.SalesPage),
        title: 'Ventes - Gestion de stock',
      },
      {
        path: 'approvisionnements',
        loadComponent: () =>
          import('./supplies/pages/supplies-page/supplies-page').then((m) => m.SuppliesPage),
        title: 'Approvisionnement - Gestion de stock',
      },
      {
        path: 'utilisateurs',
        canActivate: [roleGuard('admin')],
        loadComponent: () => import('./users/pages/users-page/users-page').then((m) => m.UsersPage),
        title: 'Utilisateurs - Gestion de stock',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
