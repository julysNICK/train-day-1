import { Test, TestingModule } from '@nestjs/testing';
import { CreateDemarcationDto } from './dto/create-demarcation.dto';
import { DermacationsController } from './dermacations.controller';
import { DermacationsService } from './dermacations.service';

describe('DermacationsController', () => {
  let controller: DermacationsController;
  let createDemarcation: jest.Mock;
  let getDemarcationById: jest.Mock;
  let getAllDemarcations: jest.Mock;

  beforeEach(async () => {
    createDemarcation = jest.fn();
    getDemarcationById = jest.fn();
    getAllDemarcations = jest.fn();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [DermacationsController],
      providers: [
        {
          provide: DermacationsService,
          useValue: {
            createDemarcation,
            getDemarcationById,
            getAllDemarcations,
          },
        },
      ],
    }).compile();

    controller = module.get(DermacationsController);
  });

  it('delegates creation to the service', async () => {
    const dto: CreateDemarcationDto = {
      name: 'North Zone',
      coordinates: [
        { lat: 0, lng: 0 },
        { lat: 0, lng: 1 },
        { lat: 1, lng: 0 },
      ],
    };
    createDemarcation.mockResolvedValue({
      id: 'demarcation-1',
      ...dto,
      createdAt: new Date(),
    });

    await controller.createDemarcation(dto);

    expect(createDemarcation).toHaveBeenCalledWith(dto);
  });

  it('delegates lookup by id to the service', async () => {
    await controller.getDemarcationById('demarcation-1');

    expect(getDemarcationById).toHaveBeenCalledWith('demarcation-1');
  });

  it('delegates listing to the service', async () => {
    await controller.getAllDemarcations();

    expect(getAllDemarcations).toHaveBeenCalledTimes(1);
  });
});
