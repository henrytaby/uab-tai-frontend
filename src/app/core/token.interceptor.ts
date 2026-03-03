import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './services/auth.service';

/**
 * INTERCEPTOR HTTP FUNCIONAL
 * Se ubica como intermediario entre tu código y el servidor de FastAPI.
 * Automáticamente adjunta de la la billetera el "Pase de Acceso" antes de llamar al backend.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  // Si hay token guardado, clonamos la petición y le incrustamos el esquema Bearer
  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    
    // Dejar pasar la petición clonada alterada
    return next(clonedRequest);
  }

  // Si no hay token, la dejamos pasar tal cual (ej. Login, Register)
  return next(req);
};
