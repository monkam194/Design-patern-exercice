// Use case : inscrire un utilisateur.
// données d'inscription → User → sauvegarde + email
// Les dépendances (ports) sont injectées : aucune technique ici.

import { User, type RegistrationData } from "./user";
import type { UserRepository } from "./user-repository.port";
import type { EmailSender } from "./email-sender.port";

export type RegisterUserDeps = {
  userRepository: UserRepository;
  emailSender: EmailSender;
};

export async function registerUser(
  data: RegistrationData,
  { userRepository, emailSender }: RegisterUserDeps,
): Promise<User> {
  const user = User.create(data);

  if (await userRepository.existsByEmail(user.email)) {
    throw new Error(`Un compte existe déjà pour ${user.email}`);
  }

  await userRepository.save(user);
  await emailSender.send(user.email, "Bienvenue !", `Bonjour ${user.name}, ton compte est créé.`);

  return user;
}
