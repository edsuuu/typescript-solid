import { SendNotificationUseCase } from './use-cases/SendNotificationUseCase';
import { EmailNotificationAdapter } from './adapters/EmailNotificationAdapter';
import { SMSNotificationAdapter } from './adapters/SMSNotificationAdapter';
import { PushNotificationAdapter } from './adapters/PushNotificationAdapter';
import { InMemoryNotificationRepository } from './adapters/InMemoryNotificationRepository';
import { Notification } from './domain/Notification';

async function main() {
  console.log('\n=== MÓDULO DE NOTIFICAÇÕES (ARQUITETURA HEXAGONAL) ===\n');

  // Configuração dos adapters
  const emailAdapter = new EmailNotificationAdapter();
  const smsAdapter = new SMSNotificationAdapter();
  const pushAdapter = new PushNotificationAdapter();
  const repository = new InMemoryNotificationRepository();

  // Use case com injeção de dependências
  const sendNotificationUseCase = new SendNotificationUseCase(
    [emailAdapter, smsAdapter, pushAdapter],
    repository,
  );

  console.log('ENVIANDO NOTIFICAÇÕES\n');

  const emailNotif = new Notification(
    '1',
    'usuario@example.com',
    'EMAIL',
    'Bem-vindo!',
    'Olá! Bem-vindo ao nosso sistema.',
  );

  const smsNotif = new Notification(
    '2',
    '+55 11 98765-4321',
    'SMS',
    '',
    'Seu código de verificação é: 123456',
  );

  const pushNotif = new Notification(
    '3',
    'device-token-123',
    'PUSH',
    'Nova Promoção',
    'Aproveite 50% de desconto em produtos selecionados!',
  );

  // Enviando notificações
  await sendNotificationUseCase.execute(emailNotif);
  console.log(`Status: ${emailNotif.status}\n`);

  await sendNotificationUseCase.execute(smsNotif);
  console.log(`Status: ${smsNotif.status}\n`);

  await sendNotificationUseCase.execute(pushNotif);
  console.log(`Status: ${pushNotif.status}\n`);

  // Consultando notificações
  console.log('HISTÓRICO DE NOTIFICAÇÕES\n');
  const allNotifications = await sendNotificationUseCase.getNotifications();

  console.table(
    allNotifications.map((n) => ({
      ID: n.id,
      Tipo: n.type,
      Destinatário: n.recipient,
      Status: n.status,
      Enviada: n.sentAt ? new Date(n.sentAt).toLocaleString('pt-BR') : '-',
    })),
  );

  // Consultando por status
  console.log('\nNOTIFICAÇÕES ENVIADAS COM SUCESSO\n');
  const sentNotifications = await sendNotificationUseCase.getNotificationsByStatus('SENT');

  console.table(
    sentNotifications.map((n) => ({
      ID: n.id,
      Tipo: n.type,
      Assunto: n.subject || '(sem assunto)',
      Status: n.status,
    })),
  );

  console.log('');
}

main();
