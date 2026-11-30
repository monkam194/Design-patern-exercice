// Adapter : implémente le port EmailSender sans vrai envoi (affiche dans la console).

import type { EmailSender } from "../domain/email-sender.port";

export class ConsoleEmailSender implements EmailSender {
  async send(to: string, subject: string, body: string): Promise<void> {
    console.log(`📧 À: ${to} | Sujet: ${subject} | ${body}`);
  }
}
