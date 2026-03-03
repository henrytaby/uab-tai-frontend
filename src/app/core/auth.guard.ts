import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from './services/auth.service';

/**
 * EL PORTERO DEL CLUB (Guard)
 * Evitará que los usuarios escriban '/dashboard' en el navegador y entren visualmente
 * si su Signal marca que no están autenticados.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Solo lee directamente de nuestro estado temporal o memoria de disco
  if (authService.isAuthenticated() || authService.getToken()) {
    return true; // Puerta abierta
  }

  // Puerta cerrada, regresar a la fila (Login)
  return router.createUrlTree(['/login']);
};
