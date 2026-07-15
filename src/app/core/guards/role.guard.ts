// Guard : bloque l'acces aux pages reservees a certains roles (ex: admin)

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { UserRole } from '../models/user';

export function roleGuard(...roles: UserRole[]): CanActivateFn {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.isAuthenticated()) {
      return router.parseUrl('/login');
    }

    if (!auth.hasRole(...roles)) {
      return router.parseUrl('/');
    }

    return true;
  };
}
