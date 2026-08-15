import { INotificationSender } from '../ports/NotificationSenderPort';
import { Notification } from '../domain/Notification';

export class SMSNotificationAdapter implements INotificationSender {
  public async send(notification: Notification): Promise<boolean> {
    if (notification.type !== 'SMS') {
      return false;
    }

    // Simulando envio de SMS
    console.log(`Enviando SMS para: ${notification.recipient}`);
    console.log(`   Mensagem: ${notification.message}`);

    // Simulando delay de processamento
    await this.delay(300);

    return true;
  }

  public supports(type: string): boolean {
    return type === 'SMS';
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
