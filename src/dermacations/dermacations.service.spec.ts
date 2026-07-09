import { ConflictException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import {
  demarcationRepository,
  DemarcationRepository,
} from './reositories/demarcation.repository';
import { GeometryService } from './geometry/geometry.services';
import { DermacationsService } from './dermacations.service';

describe('DermacationsService', () => {
  let service: DermacationsService;

  const repositoryMock: jest.Mocked<DemarcationRepository> = {
    findAll: jest.fn(),
    create: jest.fn(),
  };

  const geometryServiceMock = {
    overlaps: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const moduleRef = await Test.createTestingModule({
      providers: [
        DermacationsService,
        {
          provide: demarcationRepository,
          useValue: repositoryMock,
        },
        {
          provide: GeometryService,
          useValue: geometryServiceMock,
        },
      ],
    }).compile();

    service = moduleRef.get(DermacationsService);
  });

  it('should create a demarcation when there is no overlap', async () => {
    const dto = {
      name: 'North Zone',
      coordinates: [
        { lat: -5.52, lng: -47.48 },
        { lat: -5.53, lng: -47.49 },
        { lat: -5.54, lng: -47.47 },
      ],
    };

    repositoryMock.findAll.mockResolvedValue([]);
    repositoryMock.create.mockResolvedValue({
      id: 'demarcation-1',
      name: dto.name,
      coordinates: dto.coordinates,
      createdAt: new Date(),
    });

    const result = await service.create(dto);

    expect(result.id).toBe('demarcation-1');
    expect(repositoryMock.findAll).toHaveBeenCalledTimes(1);
    expect(repositoryMock.create).toHaveBeenCalledWith(dto);
  });

  it('should throw ConflictException when there is overlap', async () => {
    const dto = {
      name: 'New Area',
      coordinates: [
        { lat: 1, lng: 1 },
        { lat: 2, lng: 2 },
        { lat: 3, lng: 3 },
      ],
    };

    repositoryMock.findAll.mockResolvedValue([
      {
        id: 'existing-1',
        name: 'Existing Area',
        coordinates: [
          { lat: 1, lng: 1 },
          { lat: 2, lng: 2 },
          { lat: 3, lng: 3 },
        ],
        createdAt: new Date(),
      },
    ]);

    geometryServiceMock.overlaps.mockReturnValue(true);

    await expect(service.create(dto)).rejects.toThrow(ConflictException);

    expect(repositoryMock.create).not.toHaveBeenCalled();
  });
});
