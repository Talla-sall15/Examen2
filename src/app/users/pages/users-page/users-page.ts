// Page Utilisateurs : reservee aux admins (voir role.guard), gere le CRUD des comptes

import { Component, inject, signal } from '@angular/core';
import { CreateUserDto, PublicUser } from '../../../core/models/user';
import { UserForm } from '../../components/user-form/user-form';
import { UserList } from '../../components/user-list/user-list';
import { UserStore } from '../../store/user.store';

@Component({
  selector: 'app-users-page',
  imports: [UserForm, UserList],
  templateUrl: './users-page.html',
  styleUrl: './users-page.css',
})
export class UsersPage {
  readonly store = inject(UserStore);
  readonly selectedUser = signal<PublicUser | null>(null);

  selectUser(user: PublicUser): void {
    this.selectedUser.set(user);
  }

  async saveUser(event: { id?: number; payload: CreateUserDto | Partial<CreateUserDto> }): Promise<void> {
    if (event.id) {
      await this.store.updateUser(event.id, event.payload);
    } else {
      await this.store.createUser(event.payload as CreateUserDto);
    }
    this.selectedUser.set(null);
  }

  async deleteUser(id: number): Promise<void> {
    if (!confirm('Supprimer cet utilisateur ?')) {
      return;
    }
    await this.store.deleteUser(id);
  }
}
