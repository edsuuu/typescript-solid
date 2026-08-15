import { INotificationSender } from '../ports/NotificationSenderPort';
import { Notification } from '../domain/Notification';

export class PushNotificationAdapter implements INotificationSender {
  public async send(notification: Notification): Promise<boolean> {
    if (notification.type !== 'PUSH') {
      return false;
    }

    // Simulando envio de notificação push
    console.log(`Enviando notificação Push para: ${notification.recipient}`);
    console.log(`   Título: ${notification.subject}`);
    console.log(`   Corpo: ${notification.message}`);

    // Simulando delay de processamento
    await this.delay(200);

    return true;
  }

  public supports(type: string): boolean {
    return type === 'PUSH';
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
