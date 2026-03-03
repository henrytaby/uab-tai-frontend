import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

// Todo sin Lazy Loading engorroso de Modules, usando loadComponent (Moderno!)
export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then(c => c.LoginComponent)
  },
  {
    path: 'dashboard',
    // PROTECCIÓN REAL: No puedes entrar si no iniciaste sesión.
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard.component').then(c => c.DashboardComponent),
    children: [
      { path: '', redirectTo: 'tasks', pathMatch: 'full' },
      // La pestaña maestra de Tareas
      {
        path: 'tasks',
        loadComponent: () => import('./features/tasks/tasks.component').then(c => c.TasksComponent)
      }
    ]
  },
  // Cualquier locura en url va al login
  { path: '**', redirectTo: '/login' }
];
