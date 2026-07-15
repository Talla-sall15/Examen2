// Formulaire Utilisateur : le mot de passe est optionnel en mode modification

import { Component, computed, effect, input, output, signal } from '@angular/core';
import { FormField, form, email, maxLength, required } from '@angular/forms/signals';
import { CreateUserDto, PublicUser, UserRole } from '../../../core/models/user';

interface UserFormModel {
  nom: string;
  email: string;
  password: string;
  role: UserRole;
}

const emptyUserForm = (): UserFormModel => ({
  nom: '',
  email: '',
  password: '',
  role: 'vendeur',
});

@Component({
  selector: 'app-user-form',
  imports: [FormField],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  readonly user = input<PublicUser | null>(null);
  readonly saved = output<{ id?: number; payload: CreateUserDto | Partial<CreateUserDto> }>();

  readonly model = signal<UserFormModel>(emptyUserForm());

  readonly userForm = form(this.model, (path) => {
    required(path.nom, { message: 'Le nom est obligatoire.' });
    maxLength(path.nom, 80, { message: 'Maximum 80 caracteres.' });
    required(path.email, { message: "L'email est obligatoire." });
    email(path.email, { message: 'Email invalide.' });
  });

  readonly isEditMode = computed(() => this.user() !== null);

  readonly isInvalid = computed(
    () => this.userForm.nom().invalid() || this.userForm.email().invalid(),
  );

  constructor() {
    effect(() => {
      const user = this.user();
      this.model.set(
        user
          ? { nom: user.nom, email: user.email, password: '', role: user.role }
          : emptyUserForm(),
      );
    });
  }

  submit(event: SubmitEvent): void {
    event.preventDefault();

    if (this.isInvalid()) {
      return;
    }

    const user = this.user();
    const value = this.model();

    if (!user && !value.password.trim()) {
      return;
    }

    if (user) {
      const payload: Partial<CreateUserDto> = {
        nom: value.nom,
        email: value.email,
        role: value.role,
        ...(value.password.trim() ? { password: value.password } : {}),
      };
      this.saved.emit({ id: user.id, payload });
    } else {
      this.saved.emit({ payload: value });
    }

    this.model.set(emptyUserForm());
  }
}
