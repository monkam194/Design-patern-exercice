// Port : ce dont le domaine a besoin pour envoyer un email.
// Le domaine ne sait pas si c'est SMTP, SendGrid ou un console.log.

export interface EmailSender {
  send(to: string, subject: string, body: string): Promise<void>;
}
