// Adapter : implémente le port UserRepository avec une fausse base en mémoire.

import type { User } from "../domain/user";
import type { UserRepository } from "../domain/user-repository.port";

export class InMemoryUserRepository implements UserRepository {
  private readonly users = new Map<string, User>();

  async save(user: User): Promise<void> {
    this.users.set(user.id, user);
  }

  async existsByEmail(email: string): Promise<boolean> {
    return [...this.users.values()].some((user) => user.email === email);
  }

  all(): User[] {
    return [...this.users.values()];
  }
}
