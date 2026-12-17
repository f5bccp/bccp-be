import { Test, TestingModule } from '@nestjs/testing';

import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

describe('BookingController', () => {
  let bookingController: BookingController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [BookingController],
      providers: [{ provide: BookingService, useValue: {} }],
    }).compile();

    bookingController = app.get<BookingController>(BookingController);
  });

  describe('root', () => {
    it('should create the controller', () => {
      expect(bookingController).toBeInstanceOf(BookingController);
    });
  });
});
