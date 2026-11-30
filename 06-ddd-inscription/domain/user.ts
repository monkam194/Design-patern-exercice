// Entité User : représente l'utilisateur et protège ses règles métier.

export type RegistrationData = {
  email: string;
  name: string;
};

export class User {
  private constructor(
    readonly id: string,
    readonly email: string,
    readonly name: string,
    readonly createdAt: Date,
  ) {}

  static create(data: RegistrationData): User {
    const email = data.email.trim().toLowerCase();
    const name = data.name.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error(`Email invalide : ${data.email}`);
    }
    if (name.length < 2) {
      throw new Error("Le nom doit contenir au moins 2 caractères");
    }

    return new User(crypto.randomUUID(), email, name, new Date());
  }
}
