import { Test, TestingModule } from '@nestjs/testing';
import { DermacationsController } from './dermacations.controller';

describe('DermacationsController', () => {
  let controller: DermacationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DermacationsController],
    }).compile();

    controller = module.get<DermacationsController>(DermacationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
