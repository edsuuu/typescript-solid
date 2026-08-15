import { INotificationSender } from '../ports/NotificationSenderPort';
import { Notification } from '../domain/Notification';

export class EmailNotificationAdapter implements INotificationSender {
  public async send(notification: Notification): Promise<boolean> {
    if (notification.type !== 'EMAIL') {
      return false;
    }

    // Simulando envio de email
    console.log(`Enviando email para: ${notification.recipient}`);
    console.log(`   Assunto: ${notification.subject}`);
    console.log(`   Mensagem: ${notification.message}`);

    // Simulando delay de processamento
    await this.delay(500);

    return true;
  }

  public supports(type: string): boolean {
    return type === 'EMAIL';
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
