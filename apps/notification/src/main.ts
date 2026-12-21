import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

import { HttpToRpcExceptionFilter } from '@app/shared/helpers/http-to-rpc-exception.filter';

import { NotificationConfigService } from './notification.config';
import { NotificationModule } from './notification.module';

async function bootstrap() {
  const appContext =
    await NestFactory.createApplicationContext(NotificationModule);

  const configService = appContext.get(NotificationConfigService);

  const { RMQ_QUEUE } = configService.NOTIFICATION;
  const { HOST, PORT, USER, PASSWORD } = configService.RABBITMQ;

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    NotificationModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [`amqp://${USER}:${PASSWORD}@${HOST}:${PORT}`],
        queue: RMQ_QUEUE,
        queueOptions: { durable: true },
      },
    },
  );

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(appContext.get(Reflector)),
  );

  app.useGlobalFilters(new HttpToRpcExceptionFilter());

  await app.listen();
}
void bootstrap();
