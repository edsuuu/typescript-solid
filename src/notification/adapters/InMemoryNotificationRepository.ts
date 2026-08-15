import { INotificationRepository } from '../ports/NotificationRepositoryPort';
import { Notification, NotificationStatus } from '../domain/Notification';

export class InMemoryNotificationRepository implements INotificationRepository {
  private notifications: Map<string, Notification>;

  public constructor() {
    this.notifications = new Map();
  }

  public async save(notification: Notification): Promise<void> {
    this.notifications.set(notification.id, notification);
  }

  public async findById(id: string): Promise<Notification | undefined> {
    return this.notifications.get(id);
  }

  public async findAll(): Promise<Notification[]> {
    return Array.from(this.notifications.values());
  }

  public async findByStatus(status: string): Promise<Notification[]> {
    return Array.from(this.notifications.values()).filter((n) => n.status === status);
  }
}
