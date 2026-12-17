import { Test, TestingModule } from '@nestjs/testing';

import { IdentityController } from './identity.controller';
import { IdentityService } from './identity.service';

describe(IdentityController.name, () => {
  let identityController: IdentityController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [IdentityController],
      providers: [{ provide: IdentityService, useValue: {} }],
    }).compile();

    identityController = app.get<IdentityController>(IdentityController);
  });

  describe('root', () => {
    it('should be truthy', () => {
      expect(identityController).toBeTruthy();
    });
  });
});
