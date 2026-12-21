import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { UserDto, UserStatus } from '@app/shared/dtos/user.dto';
import { AccessTokenPayload, TokenType } from '@app/shared/types/auth.types';

import { ApiGatewayConfigService } from '../api-gateway.config';
import { JWT_ACCESS_STRATEGY } from './auth.constants';

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(
  Strategy,
  JWT_ACCESS_STRATEGY,
) {
  constructor(private readonly config: ApiGatewayConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.JWT.SECRET,
    });
  }

  validate(payload: AccessTokenPayload): UserDto {
    const { tokenType, user } = payload;

    if (tokenType !== TokenType.ACCESS) {
      throw new UnauthorizedException('Invalid token type');
    }

    if (user.status !== UserStatus.Active) {
      throw new UnauthorizedException('User is blocked');
    }

    return user;
  }
}
