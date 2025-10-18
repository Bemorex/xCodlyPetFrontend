import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ApiAuthService } from '../services/api-auth';
import { toObservable } from '@angular/core/rxjs-interop';
import { map, filter, take, switchMap } from 'rxjs/operators';

export const apiAuthGuard: CanActivateFn = () => {
  const authService = inject(ApiAuthService);
  const router = inject(Router);
  const loading$ = toObservable(authService.loading);
  const isAuthenticated$ = toObservable(authService.isAuthenticated);

  return loading$.pipe(
    filter((loading) => !loading),
    take(1),
    switchMap(() => isAuthenticated$),
    map((isAuthenticated) => {
      if (isAuthenticated) {
        return true;
      }
      router.navigate(['/welcome']);
      return false;
    })
  );
};

export const apiPublicGuard: CanActivateFn = () => {
  const authService = inject(ApiAuthService);
  const router = inject(Router);

  const loading$ = toObservable(authService.loading);
  const isAuthenticated$ = toObservable(authService.isAuthenticated);

  return loading$.pipe(
    filter((loading) => !loading),
    take(1),
    switchMap(() => isAuthenticated$),
    map((isAuthenticated) => {
      if (isAuthenticated) {
        router.navigate(['/pets']);
        return false;
      }
      return true;
    })
  );
};