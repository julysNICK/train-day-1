import { Test, TestingModule } from '@nestjs/testing';
import { CheckInsController } from './check-ins.controller';
import { CheckInsService } from './check-ins.service';
import { CreateCheckInDto } from './dto/create-check-in.dto';

describe('CheckInsController', () => {
  let controller: CheckInsController;
  let service: jest.Mocked<Pick<CheckInsService, 'createCheckIn'>>;

  beforeEach(async () => {
    service = { createCheckIn: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CheckInsController],
      providers: [{ provide: CheckInsService, useValue: service }],
    }).compile();

    controller = module.get(CheckInsController);
  });

  it('delegates check-in creation to the service', () => {
    const dto = new CreateCheckInDto(
      '76e250bb-bb7f-4f9f-971f-1b084cb4ea19',
      30,
    );
    const checkIn = {
      id: 'check-in-1',
      userId: dto.userId,
      durationInMinutes: dto.durationInMinutes,
      createdAt: new Date('2026-07-12T12:00:00.000Z'),
    };
    service.createCheckIn.mockReturnValue(checkIn);

    expect(controller.createCheckIn(dto)).toEqual(checkIn);
    expect(service.createCheckIn).toHaveBeenCalledWith(dto);
  });
});
