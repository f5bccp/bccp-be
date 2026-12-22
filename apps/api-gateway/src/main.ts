import 'reflect-metadata';

import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import cookieParser from 'cookie-parser';

import { RpcClientErrorInterceptor } from '@app/shared/helpers/rpc-client-error.interceptor';
import { RpcToHttpExceptionFilter } from '@app/shared/helpers/rpc-to-http-exception.filter';

import { ApiGatewayConfigService } from './api-gateway.config';
import { ApiGatewayModule } from './api-gateway.module';
import { JwtAccessAuthGuard } from './auth/jwt-access.guard';
import { RoleAccessGuard } from './auth/role-access.guard';
import { setupDocs } from './config/docs.config';

async function bootstrap() {
  const appContext =
    await NestFactory.createApplicationContext(ApiGatewayModule);

  const configService = appContext.get(ApiGatewayConfigService);

  const { HOST, PORT, CLIENT_ORIGIN } = configService.API_GATEWAY;

  const app = await NestFactory.create(ApiGatewayModule);

  const reflector = appContext.get(Reflector);

  app.useGlobalGuards(
    new JwtAccessAuthGuard(reflector),
    new RoleAccessGuard(reflector),
  );

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(reflector),
    new RpcClientErrorInterceptor(),
  );
  app.useGlobalFilters(new RpcToHttpExceptionFilter());

  app.use(cookieParser());

  app.enableCors({
    origin: CLIENT_ORIGIN,
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });

  if (configService.API_GATEWAY.SHOW_DOCS) {
    setupDocs(app);
  }

  await app.listen(PORT, HOST);
}
void bootstrap();
