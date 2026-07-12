import { InMemoryDemarcationRepository } from './in-memory-demarcation.repository';

describe('InMemoryDemarcationRepository', () => {
  const input = {
    name: 'North Zone',
    coordinates: [
      { lat: 0, lng: 0 },
      { lat: 0, lng: 1 },
      { lat: 1, lng: 0 },
    ],
  };
  let repository: InMemoryDemarcationRepository;

  beforeEach(() => {
    repository = new InMemoryDemarcationRepository();
  });

  it('creates and stores a demarcation', async () => {
    const created = await repository.create(input);

    expect(created).toEqual({
      id: expect.any(String),
      ...input,
      createdAt: expect.any(Date),
    });
    await expect(repository.findAll()).resolves.toEqual([created]);
  });

  it('finds a demarcation by id', async () => {
    const created = await repository.create(input);

    await expect(repository.findById(created.id)).resolves.toBe(created);
  });

  it('returns null when the id does not exist', async () => {
    await expect(repository.findById('unknown')).resolves.toBeNull();
  });
});
