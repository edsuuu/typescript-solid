import { Notification } from '../domain/Notification';

export interface INotificationSender {
  send(notification: Notification): Promise<boolean>;
  supports(type: string): boolean;
}
