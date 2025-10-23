import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
// Quita la siguiente importación si no la usas para nada más
// import { provideZonelessChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // 👇 QUITA ESTA LÍNEA
    // provideZonelessChangeDetection(),
    provideRouter(routes),
    provideClientHydration(withEventReplay())
    // Si tenías otros providers, déjalos
  ]
};
