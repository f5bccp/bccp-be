import { Injectable } from '@nestjs/common';

import { createConfigService } from '@app/shared/config/config.service';
import { selectConfigSchema } from '@app/shared/config/select-config-schema';

const newsConfigSchema = selectConfigSchema([
  'DB.HOST',
  'DB.PORT',
  'DB.USER',
  'DB.PASSWORD',
  'DB.NAME',

  'RABBITMQ.HOST',
  'RABBITMQ.PORT',
  'RABBITMQ.USER',
  'RABBITMQ.PASSWORD',

  'NEWS.RMQ_QUEUE',
  'STORAGE.RMQ_QUEUE',
]);

@Injectable()
export class NewsConfigService extends createConfigService(newsConfigSchema) {}
