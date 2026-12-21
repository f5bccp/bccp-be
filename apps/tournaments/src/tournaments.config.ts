import { Injectable } from '@nestjs/common';

import { createConfigService } from '@app/shared/config/config.service';
import { selectConfigSchema } from '@app/shared/config/select-config-schema';

const tournamentsConfigSchema = selectConfigSchema([
  'DB.HOST',
  'DB.PORT',
  'DB.USER',
  'DB.PASSWORD',
  'DB.NAME',

  'RABBITMQ.HOST',
  'RABBITMQ.PORT',
  'RABBITMQ.USER',
  'RABBITMQ.PASSWORD',

  'TOURNAMENTS.RMQ_QUEUE',
]);

@Injectable()
export class TournamentsConfigService extends createConfigService(
  tournamentsConfigSchema,
) {}
