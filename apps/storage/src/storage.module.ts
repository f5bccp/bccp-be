import { Module } from '@nestjs/common';
import { NestMinioModule } from 'nestjs-minio';

import { ConfigModule } from '@app/shared/config/config.module';

import { StorageConfigService } from './storage.config';
import { StorageController } from './storage.controller';
import { StorageService } from './storage.service';

@Module({
  imports: [
    ConfigModule.forService(StorageConfigService),
    NestMinioModule.registerAsync({
      inject: [StorageConfigService],
      useFactory: (config: StorageConfigService) => {
        const {
          ENDPOINT,
          PORT,
          ACCESS_KEY_ID,
          SECRET_ACCESS_KEY,
          REGION,
          SECURE,
        } = config.S3;

        return {
          endPoint: ENDPOINT,
          port: PORT,
          accessKey: ACCESS_KEY_ID,
          secretKey: SECRET_ACCESS_KEY,
          region: REGION,
          useSSL: SECURE,
        };
      },
    }),
  ],
  controllers: [StorageController],
  providers: [StorageService],
})
export class StorageModule {}
