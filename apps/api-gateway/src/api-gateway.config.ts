import { Injectable } from '@nestjs/common';

import { createConfigService } from '@app/shared/config/config.service';
import { selectConfigSchema } from '@app/shared/config/select-config-schema';

const apiGatewayConfigSchema = selectConfigSchema([
  'API_GATEWAY.HOST',
  'API_GATEWAY.PORT',
  'API_GATEWAY.CLIENT_ORIGIN',
  'API_GATEWAY.SHOW_DOCS',
  'API_GATEWAY.SHOW_VERSIONS',

  'RABBITMQ.HOST',
  'RABBITMQ.PORT',
  'RABBITMQ.USER',
  'RABBITMQ.PASSWORD',

  'JWT.SECRET',

  'IDENTITY.RMQ_QUEUE',
  'BILLIARD_TABLES.RMQ_QUEUE',
  'BOOKING.RMQ_QUEUE',
  'TOURNAMENTS.RMQ_QUEUE',
  'STATISTICS.RMQ_QUEUE',
  'NEWS.RMQ_QUEUE',
]);

@Injectable()
export class ApiGatewayConfigService extends createConfigService(
  apiGatewayConfigSchema,
) {}
