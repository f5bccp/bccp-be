import { Injectable } from '@nestjs/common';

import { createConfigService } from '@app/shared/config/config.service';
import { selectConfigSchema } from '@app/shared/config/select-config-schema';

const notificationConfigSchema = selectConfigSchema([
  'RABBITMQ.HOST',
  'RABBITMQ.PORT',
  'RABBITMQ.USER',
  'RABBITMQ.PASSWORD',

  'MAIL_SERVER.HOST',
  'MAIL_SERVER.PORT',
  'MAIL_SERVER.USER',
  'MAIL_SERVER.PASSWORD',
  'MAIL_SERVER.SECURE',

  'NOTIFICATION.RMQ_QUEUE',
  'NOTIFICATION.SENDER_NAME',
  'NOTIFICATION.SENDER_EMAIL',
]);

@Injectable()
export class NotificationConfigService extends createConfigService(
  notificationConfigSchema,
) {}
