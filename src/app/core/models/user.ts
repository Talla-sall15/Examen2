// Modele de donnees Utilisateur : nom, email, mot de passe, role (admin/gestionnaire/vendeur)

export type UserRole = 'admin' | 'gestionnaire' | 'vendeur';

export interface User {
  id: number;
  nom: string;
  email: string;
  password: string;
  role: UserRole;
}

export type CreateUserDto = Omit<User, 'id'>;

export type PublicUser = Omit<User, 'password'>;

export function toPublicUser(user: User): PublicUser {
  const { password, ...publicUser } = user;
  return publicUser;
}
