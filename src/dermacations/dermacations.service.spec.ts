import { Test } from '@nestjs/testing';
import { DermacationsService } from './dermacations.service';
import { GeometryService } from './geometry/geometry.services';
import {
  demarcationRepository,
  Demarcation,
  DemarcationRepository,
} from './reositories/demarcation.repository';

describe('DermacationsService', () => {
  let service: DermacationsService;
  let repository: jest.Mocked<DemarcationRepository>;
  let geometry: jest.Mocked<Pick<GeometryService, 'overlap'>>;

  const dto = {
    name: 'North Zone',
    coordinates: [
      { lat: 0, lng: 0 },
      { lat: 0, lng: 1 },
      { lat: 1, lng: 0 },
    ],
  };
  const demarcation: Demarcation = {
    id: 'demarcation-1',
    ...dto,
    createdAt: new Date('2026-07-12T12:00:00.000Z'),
  };

  beforeEach(async () => {
    repository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
    };
    geometry = { overlap: jest.fn() };

    const moduleRef = await Test.createTestingModule({
      providers: [
        DermacationsService,
        { provide: demarcationRepository, useValue: repository },
        { provide: GeometryService, useValue: geometry },
      ],
    }).compile();

    service = moduleRef.get(DermacationsService);
  });

  it('creates a demarcation when it does not overlap existing ones', async () => {
    repository.findAll.mockResolvedValue([demarcation]);
    geometry.overlap.mockReturnValue(false);
    repository.create.mockResolvedValue({
      ...demarcation,
      id: 'demarcation-2',
    });

    await expect(service.createDemarcation(dto)).resolves.toMatchObject({
      id: 'demarcation-2',
    });
    expect(geometry.overlap).toHaveBeenCalledWith(
      demarcation.coordinates,
      dto.coordinates,
    );
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('rejects creation when an overlap is found', async () => {
    repository.findAll.mockResolvedValue([demarcation]);
    geometry.overlap.mockReturnValue(true);

    await expect(service.createDemarcation(dto)).rejects.toThrow(
      'Demarcation overlaps with existing ones',
    );
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('gets a demarcation by id', async () => {
    repository.findById.mockResolvedValue(demarcation);

    await expect(service.getDemarcationById(demarcation.id)).resolves.toBe(
      demarcation,
    );
    expect(repository.findById).toHaveBeenCalledWith(demarcation.id);
  });

  it('lists all demarcations', async () => {
    repository.findAll.mockResolvedValue([demarcation]);

    await expect(service.getAllDemarcations()).resolves.toEqual([demarcation]);
  });
});
