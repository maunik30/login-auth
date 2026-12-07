import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './core/auth.interceptor';

export const appConfig: ApplicationConfig = {
  // Without withInterceptors([...]) the interceptor never runs
  providers: [provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))],
};
