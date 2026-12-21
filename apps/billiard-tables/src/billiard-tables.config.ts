import { Injectable } from '@nestjs/common';

import { createConfigService } from '@app/shared/config/config.service';
import { selectConfigSchema } from '@app/shared/config/select-config-schema';

const billiardTablesConfigSchema = selectConfigSchema([
  'DB.HOST',
  'DB.PORT',
  'DB.USER',
  'DB.PASSWORD',
  'DB.NAME',

  'RABBITMQ.HOST',
  'RABBITMQ.PORT',
  'RABBITMQ.USER',
  'RABBITMQ.PASSWORD',

  'BILLIARD_TABLES.RMQ_QUEUE',
  'STORAGE.RMQ_QUEUE',
]);

@Injectable()
export class BilliardTablesConfigService extends createConfigService(
  billiardTablesConfigSchema,
) {}
