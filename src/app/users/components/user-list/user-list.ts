// Composant de presentation : affiche le tableau des utilisateurs

import { Component, input, output } from '@angular/core';
import { PublicUser } from '../../../core/models/user';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  readonly users = input.required<PublicUser[]>();
  readonly loading = input(false);

  readonly edit = output<PublicUser>();
  readonly remove = output<number>();
}
