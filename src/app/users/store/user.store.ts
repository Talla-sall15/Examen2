// Store Utilisateur : charge les utilisateurs (sans mot de passe) et gere leur CRUD

import { computed, inject, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { CreateUserDto, PublicUser } from '../../core/models/user';
import { UserService } from '../services/user.service';

@Injectable({ providedIn: 'root' })
export class UserStore {
  private readonly userService = inject(UserService);

  readonly usersResource = httpResource<PublicUser[]>(() => '/api/users');

  readonly users = computed(() => this.usersResource.value() ?? []);
  readonly isLoading = computed(() => this.usersResource.isLoading());

  async createUser(payload: CreateUserDto): Promise<void> {
    await firstValueFrom(this.userService.create(payload));
    this.usersResource.reload();
  }

  async updateUser(id: number, payload: Partial<CreateUserDto>): Promise<void> {
    await firstValueFrom(this.userService.update(id, payload));
    this.usersResource.reload();
  }

  async deleteUser(id: number): Promise<void> {
    await firstValueFrom(this.userService.delete(id));
    this.usersResource.reload();
  }
}
