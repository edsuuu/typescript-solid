export type NotificationType = 'EMAIL' | 'SMS' | 'PUSH';
export type NotificationStatus = 'PENDING' | 'SENT' | 'FAILED';

export class Notification {
  id: string;
  recipient: string;
  type: NotificationType;
  subject: string;
  message: string;
  status: NotificationStatus;
  createdAt: Date;
  sentAt?: Date;
  error?: string;

  public constructor(
    id: string,
    recipient: string,
    type: NotificationType,
    subject: string,
    message: string,
  ) {
    this.id = id;
    this.recipient = recipient;
    this.type = type;
    this.subject = subject;
    this.message = message;
    this.status = 'PENDING';
    this.createdAt = new Date();
  }

  public markAsSent(): void {
    this.status = 'SENT';
    this.sentAt = new Date();
  }

  public markAsFailed(error: string): void {
    this.status = 'FAILED';
    this.error = error;
  }
}
