// Service Authentification : login, deconnexion, session persistee en LocalStorage, verification des roles

import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PublicUser } from '../../core/models/user';

const SESSION_KEY = 'stock-session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly currentUserSignal = signal<PublicUser | null>(this.readSession());

  readonly currentUser = computed(() => this.currentUserSignal());
  readonly isAuthenticated = computed(() => this.currentUserSignal() !== null);
  readonly role = computed(() => this.currentUserSignal()?.role ?? null);

  private readSession(): PublicUser | null {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as PublicUser) : null;
  }

  async login(email: string, password: string): Promise<PublicUser> {
    const user = await firstValueFrom(
      this.http.post<PublicUser>('/api/auth/login', { email, password }),
    );

    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    this.currentUserSignal.set(user);
    return user;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.currentUserSignal.set(null);
  }

  hasRole(...roles: PublicUser['role'][]): boolean {
    const current = this.currentUserSignal();
    return current !== null && roles.includes(current.role);
  }
}
