import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Lazy-load the auth module
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  // A protected route
  {
    path: 'dashboard',
    // Create a dashboard component for this
    loadComponent: () => import('./dashboard/dashboard.component').then(c => c.DashboardComponent),
    canActivate: [authGuard]
  },
  // Default route
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },
  // Wildcard route for 404
  { path: '**', redirectTo: '/auth/login' }
];
