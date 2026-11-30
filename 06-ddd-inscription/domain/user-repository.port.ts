// Port : ce dont le domaine a besoin pour sauvegarder un utilisateur.
// Le domaine ne sait pas si c'est Postgres, Mongo ou de la mémoire.

import type { User } from "./user";

export interface UserRepository {
  save(user: User): Promise<void>;
  existsByEmail(email: string): Promise<boolean>;
}
