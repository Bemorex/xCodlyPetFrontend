import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ApiAuthService } from '../services/api-auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(ApiAuthService);

  // Get token from auth service
  const token = authService.getToken();

  // Clone request and add authorization header if token exists
  let authReq = req;
  if (token && req.url.includes('/api/')) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // Handle the request
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // If 401 Unauthorized, logout user
      if (error.status === 401) {
        authService.logout();
      }
      
      return throwError(() => error);
    })
  );
};