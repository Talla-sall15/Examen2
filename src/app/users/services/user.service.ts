// Service Utilisateur : appels HTTP CRUD vers /api/users (le mot de passe n'est jamais renvoye)

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateUserDto, PublicUser } from '../../core/models/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/users';

  findAll() {
    return this.http.get<PublicUser[]>(this.apiUrl);
  }

  create(payload: CreateUserDto) {
    return this.http.post<PublicUser>(this.apiUrl, payload);
  }

  update(id: number, payload: Partial<CreateUserDto>) {
    return this.http.put<PublicUser>(`${this.apiUrl}/${id}`, payload);
  }

  delete(id: number) {
    return this.http.delete<{ success: boolean }>(`${this.apiUrl}/${id}`);
  }
}
