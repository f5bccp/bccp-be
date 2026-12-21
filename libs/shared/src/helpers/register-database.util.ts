import type { Type } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import type { SelectedConfig } from '../config/select-config-schema';

type DatabaseConfig = SelectedConfig<
  'DB.HOST' | 'DB.PORT' | 'DB.USER' | 'DB.PASSWORD' | 'DB.NAME'
>;

export const registerDatabase = (configProvider: Type<DatabaseConfig>) => {
  return TypeOrmModule.forRootAsync({
    inject: [configProvider],
    useFactory: (config: DatabaseConfig) => {
      const { HOST, PORT, USER, PASSWORD, NAME } = config.DB;

      return {
        type: 'postgres',
        host: HOST,
        port: PORT,
        username: USER,
        password: PASSWORD,
        database: NAME,
        autoLoadEntities: true,
      };
    },
  });
};
