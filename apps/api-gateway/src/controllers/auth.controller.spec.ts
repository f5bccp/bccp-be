import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';

import { IdentityClient } from '@app/shared/services/identity/identity.client';

import { AuthController } from './auth.controller';

describe(AuthController.name, () => {
  let authController: AuthController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: JwtService, useValue: {} },
        { provide: IdentityClient, useValue: {} },
      ],
    }).compile();

    authController = app.get<AuthController>(AuthController);
  });

  describe('root', () => {
    it('should be truthy', () => {
      expect(authController).toBeTruthy();
    });
  });
});
