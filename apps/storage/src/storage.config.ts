import { Injectable } from '@nestjs/common';

import { createConfigService } from '@app/shared/config/config.service';
import { selectConfigSchema } from '@app/shared/config/select-config-schema';

const storageConfigSchema = selectConfigSchema([
  'RABBITMQ.HOST',
  'RABBITMQ.PORT',
  'RABBITMQ.USER',
  'RABBITMQ.PASSWORD',

  'S3.ENDPOINT',
  'S3.PORT',
  'S3.ACCESS_KEY_ID',
  'S3.SECRET_ACCESS_KEY',
  'S3.SECURE',
  'S3.REGION',

  'STORAGE.RMQ_QUEUE',
]);

@Injectable()
export class StorageConfigService extends createConfigService(
  storageConfigSchema,
) {}
