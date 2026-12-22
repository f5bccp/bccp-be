import { Controller, Get, Header, NotFoundException } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

import { BUILD_VERSION } from '@app/shared/constants';

import { ApiGatewayConfigService } from '../api-gateway.config';
import { PublicRoute } from '../auth/auth.decorators';

@ApiExcludeController()
@Controller('version')
export class VersionController {
  constructor(private readonly config: ApiGatewayConfigService) {}

  @PublicRoute()
  @Header('Cache-Control', 'no-store')
  @Get()
  getVersion(): { version: string } {
    if (!this.config.API_GATEWAY.SHOW_VERSIONS) {
      throw new NotFoundException();
    }

    return { version: BUILD_VERSION };
  }
}
