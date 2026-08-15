import { INotificationSender } from '../ports/NotificationSenderPort';
import { INotificationRepository } from '../ports/NotificationRepositoryPort';
import { Notification } from '../domain/Notification';

export class SendNotificationUseCase {
  private senders: INotificationSender[];
  private repository: INotificationRepository;

  public constructor(senders: INotificationSender[], repository: INotificationRepository) {
    this.senders = senders;
    this.repository = repository;
  }

  public async execute(notification: Notification): Promise<boolean> {
    await this.repository.save(notification);

    const sender = this.senders.find((s) => s.supports(notification.type));

    if (!sender) {
      notification.markAsFailed(`Nenhum adaptador disponível para tipo: ${notification.type}`);
      await this.repository.save(notification);
      return false;
    }

    try {
      const success = await sender.send(notification);

      if (success) {
        notification.markAsSent();
      } else {
        notification.markAsFailed('Falha ao enviar notificação');
      }

      await this.repository.save(notification);
      return success;
    } catch (error) {
      notification.markAsFailed(error instanceof Error ? error.message : 'Erro desconhecido');
      await this.repository.save(notification);
      return false;
    }
  }

  public async getNotifications(): Promise<Notification[]> {
    return this.repository.findAll();
  }

  public async getNotificationsByStatus(status: string): Promise<Notification[]> {
    return this.repository.findByStatus(status);
  }
}
