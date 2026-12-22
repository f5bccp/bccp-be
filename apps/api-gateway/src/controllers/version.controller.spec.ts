import type { Server } from 'node:http';

import type { INestApplication } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import request from 'supertest';

import { ApiGatewayConfigService } from '../api-gateway.config';
import { VersionController } from './version.controller';
import { JwtAccessAuthGuard } from '../auth/jwt-access.guard';
import { RoleAccessGuard } from '../auth/role-access.guard';

describe('GET /version', () => {
  let app: INestApplication<Server>;
  let showVersions: boolean;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [VersionController],
      providers: [
        {
          provide: ApiGatewayConfigService,
          useValue: {
            API_GATEWAY: {
              get SHOW_VERSIONS() {
                return showVersions;
              },
            },
          },
        },
      ],
    }).compile();

    app = moduleRef.createNestApplication<INestApplication<Server>>();
    const reflector = moduleRef.get(Reflector);
    app.useGlobalGuards(
      new JwtAccessAuthGuard(reflector),
      new RoleAccessGuard(reflector),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns 404 when version disclosure is disabled', () => {
    showVersions = false;
    return request(app.getHttpServer()).get('/version').expect(404);
  });

  it('reports the build version publicly without caching it', () => {
    showVersions = true;
    return request(app.getHttpServer())
      .get('/version')
      .expect(200, { version: 'local' })
      .expect('Cache-Control', 'no-store');
  });
});
