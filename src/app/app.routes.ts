import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'manufacturers',
    loadChildren: () => import('./features/manufacturers/manufacturers.routes').then(m => m.MANUFACTURERS_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'manufacturers',
  },
];
