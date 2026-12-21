import type { Type } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import type { SelectedConfig } from '../config/select-config-schema';

type JwtConfig = SelectedConfig<'JWT.SECRET'>;

export const registerJwt = (configProvider: Type<JwtConfig>) => {
  return JwtModule.registerAsync({
    inject: [configProvider],
    useFactory: (config: JwtConfig) => {
      const { SECRET } = config.JWT;

      return {
        secret: SECRET,
      };
    },
  });
};
