import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { PRODUCTS_API } from './api.config';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();

  // Only protected endpoints get the header (also avoids needless CORS preflight on public APIs).
  if (token && req.url.startsWith(`${PRODUCTS_API}/auth/`)) {
    // requests are immutable, so clone() makes a modified copy
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);
};
