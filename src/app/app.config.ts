import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { routes } from './app.routes';
import { authInterceptor } from './core/token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Esto es magia negra de Angular v17+:
    // Inicializa el sistema HTTP Global, usa Fetch API moderno nativamente,
    // e inyecta silenciosamente a nuestro "policía" `authInterceptor` que le pega el Token
    // a cualquier petición saliente. Todo en 1 línea sin modulos.
    provideHttpClient(
      withFetch(), 
      withInterceptors([authInterceptor])
    ),
    provideAnimationsAsync()
  ]
};
