import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient(), provideAnimations(),   // habilita animaciones
    provideToastr({
      timeOut: 3000,              // duración en ms
      positionClass: 'toast-top-right', // posición en pantalla
      preventDuplicates: true,    // evita mensajes repetidos
      // closeButton: true,          // muestra botón de cerrar
      progressBar: true,          // barra de progreso
      // newestOnTop: true           // los nuevos aparecen arriba
    })
  ]
};
