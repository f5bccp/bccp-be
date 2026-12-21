import { Injectable } from '@nestjs/common';

import { createConfigService } from '@app/shared/config/config.service';
import { selectConfigSchema } from '@app/shared/config/select-config-schema';

const identityConfigSchema = selectConfigSchema([
  'DB.HOST',
  'DB.PORT',
  'DB.USER',
  'DB.PASSWORD',
  'DB.NAME',

  'RABBITMQ.HOST',
  'RABBITMQ.PORT',
  'RABBITMQ.USER',
  'RABBITMQ.PASSWORD',

  'JWT.SECRET',
  'JWT.ACCESS_EXPIRES',
  'JWT.REFRESH_EXPIRES',
  'JWT.ACTIVATION_EXPIRES',

  'IDENTITY.RMQ_QUEUE',
  'IDENTITY.ACTIVATION_URL',
  'NOTIFICATION.RMQ_QUEUE',
  'STORAGE.RMQ_QUEUE',
]);

@Injectable()
export class IdentityConfigService extends createConfigService(
  identityConfigSchema,
) {}
