/**
 * Exercice 4 : créer le bon repository
 * Pattern : FACTORY
 *
 * On veut sauvegarder un utilisateur, mais selon l'environnement le stockage change :
 * - production    → PostgresUserRepository
 * - développement → MongoUserRepository
 * - test          → MemoryUserRepository
 *
 * Objectif : créer le bon repository sans disperser cette logique partout
 * dans le code. Le choix est fait à UN SEUL endroit : la factory.
 */

type User = { id: string; name: string };

// Le port : ce que l'application attend d'un repository
export interface UserRepository {
  save(user: User): Promise<void>;
  findById(id: string): Promise<User | null>;
}

// --- Les implémentations ------------------------------------------------
// (Postgres et Mongo sont simulés : en vrai, on utiliserait pg / mongodb)

export class PostgresUserRepository implements UserRepository {
  private rows = new Map<string, User>();
  constructor(private readonly connectionString: string) {}

  async save(user: User): Promise<void> {
    // INSERT INTO users (id, name) VALUES ($1, $2) ON CONFLICT (id) DO UPDATE ...
    this.rows.set(user.id, user);
  }
  async findById(id: string): Promise<User | null> {
    // SELECT id, name FROM users WHERE id = $1
    return this.rows.get(id) ?? null;
  }
}

export class MongoUserRepository implements UserRepository {
  private documents = new Map<string, User>();
  constructor(private readonly uri: string) {}

  async save(user: User): Promise<void> {
    // db.collection("users").replaceOne({ _id: user.id }, user, { upsert: true })
    this.documents.set(user.id, user);
  }
  async findById(id: string): Promise<User | null> {
    // db.collection("users").findOne({ _id: id })
    return this.documents.get(id) ?? null;
  }
}

export class MemoryUserRepository implements UserRepository {
  private users = new Map<string, User>();

  async save(user: User): Promise<void> {
    this.users.set(user.id, user);
  }
  async findById(id: string): Promise<User | null> {
    return this.users.get(id) ?? null;
  }
}

// --- La Factory : le seul endroit qui connaît les implémentations -------

export type Environment = "production" | "development" | "test";

export function createUserRepository(env: Environment): UserRepository {
  switch (env) {
    case "production":
      return new PostgresUserRepository(process.env.DATABASE_URL ?? "postgres://localhost/app");
    case "development":
      return new MongoUserRepository(process.env.MONGO_URL ?? "mongodb://localhost/app");
    case "test":
      return new MemoryUserRepository();
  }
}

// --- Code applicatif : il ne sait pas quel repository il reçoit ---------

export async function registerUser(repository: UserRepository, name: string): Promise<User> {
  const user = { id: crypto.randomUUID(), name };
  await repository.save(user);
  return user;
}

// --- Utilisation ---------------------------------------------------------

const env = (process.env.APP_ENV as Environment) ?? "test";
const repository = createUserRepository(env);

const user = await registerUser(repository, "Jose");
console.log(env, "→", repository.constructor.name);
console.log(await repository.findById(user.id)); // { id: '...', name: 'Jose' }
