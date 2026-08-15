import { Notification } from '../domain/Notification';

export interface INotificationRepository {
  save(notification: Notification): Promise<void>;
  findById(id: string): Promise<Notification | undefined>;
  findAll(): Promise<Notification[]>;
  findByStatus(status: string): Promise<Notification[]>;
}
