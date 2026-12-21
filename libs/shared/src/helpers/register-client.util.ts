import type { Type } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import type { SelectedConfig } from '../config/select-config-schema';
import { Service } from '../services/services.types';

type RabbitMqConfig = SelectedConfig<
  'RABBITMQ.HOST' | 'RABBITMQ.PORT' | 'RABBITMQ.USER' | 'RABBITMQ.PASSWORD'
>;

type QueueConfig<Target extends Service> = Pick<
  SelectedConfig<`${Service}.RMQ_QUEUE`>,
  Target
>;

type ClientConfig<Target extends Service> = RabbitMqConfig &
  QueueConfig<Target>;

export const registerClient = <Target extends Service>(
  service: Target,
  configProvider: Type<ClientConfig<NoInfer<Target>>>,
) => {
  return ClientsModule.registerAsync([
    {
      name: service,
      inject: [configProvider],
      useFactory: (configService: ClientConfig<Target>) => {
        const { RMQ_QUEUE } = configService[service];
        const { HOST, PORT, USER, PASSWORD } = configService.RABBITMQ;

        return {
          transport: Transport.RMQ,
          options: {
            urls: [`amqp://${USER}:${PASSWORD}@${HOST}:${PORT}`],
            queue: RMQ_QUEUE,
            queueOptions: { durable: true },
          },
        };
      },
    },
  ]);
};
