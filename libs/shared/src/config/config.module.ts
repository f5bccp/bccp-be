import { DynamicModule, Module, type Type } from '@nestjs/common';

@Module({})
export class ConfigModule {
  static forService(configService: Type<object>): DynamicModule {
    return {
      module: ConfigModule,
      global: true,
      providers: [configService],
      exports: [configService],
    };
  }
}
