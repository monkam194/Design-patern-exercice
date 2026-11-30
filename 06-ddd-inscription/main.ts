/**
 * Exercice 6 : organiser l'inscription
 * Architecture : DDD simplifié (Domain / Infrastructure) avec Ports & Adapters
 *
 * - domain/          : entité User, ports, use case registerUser
 * - infrastructure/  : adapters (fausse base en mémoire, faux envoi d'email)
 * - main.ts          : branche les adapters sur les ports (injection des dépendances)
 */

import { registerUser } from "./domain/register-user";
import { InMemoryUserRepository } from "./infrastructure/in-memory-user-repository";
import { ConsoleEmailSender } from "./infrastructure/console-email-sender";

const userRepository = new InMemoryUserRepository();
const emailSender = new ConsoleEmailSender();
const deps = { userRepository, emailSender };

const user = await registerUser({ email: "Jose@Example.com ", name: "Jose" }, deps);
console.log("Inscrit :", user);

for (const data of [
  { email: "jose@example.com", name: "Jose" }, // déjà inscrit
  { email: "pas-un-email", name: "Test" }, // email invalide
]) {
  try {
    await registerUser(data, deps);
  } catch (error) {
    console.log("Refusé :", (error as Error).message);
  }
}

console.log("En base :", userRepository.all().length, "utilisateur(s)");
