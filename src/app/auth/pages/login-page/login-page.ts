// Page de connexion : verifie l'email/mot de passe via AuthService puis redirige vers l'accueil

import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormField, form, required } from '@angular/forms/signals';
import { AuthService } from '../../services/auth.service';

interface LoginModel {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login-page',
  imports: [FormField],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly model = signal<LoginModel>({ email: '', password: '' });
  readonly loginForm = form(this.model, (path) => {
    required(path.email, { message: "L'email est obligatoire." });
    required(path.password, { message: 'Le mot de passe est obligatoire.' });
  });

  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.errorMessage.set(null);

    if (this.loginForm.email().invalid() || this.loginForm.password().invalid()) {
      return;
    }

    this.submitting.set(true);

    try {
      await this.auth.login(this.model().email, this.model().password);
      this.router.navigateByUrl('/');
    } catch {
      this.errorMessage.set('Email ou mot de passe incorrect.');
    } finally {
      this.submitting.set(false);
    }
  }
}
