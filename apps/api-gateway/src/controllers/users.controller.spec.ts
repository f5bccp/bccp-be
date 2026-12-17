import { Test, TestingModule } from '@nestjs/testing';

import { IdentityClient } from '@app/shared/services/identity/identity.client';

import { UsersController } from './users.controller';

describe(UsersController.name, () => {
  let usersController: UsersController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: IdentityClient, useValue: {} }],
    }).compile();

    usersController = app.get<UsersController>(UsersController);
  });

  describe('root', () => {
    it('should be truthy', () => {
      expect(usersController).toBeTruthy();
    });
  });
});
