import { CheckInsService } from './check-ins.service';
import { CreateCheckInDto } from './dto/create-check-in.dto';

describe('CheckInsService', () => {
  const userId = '76e250bb-bb7f-4f9f-971f-1b084cb4ea19';
  let service: CheckInsService;

  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2026-07-12T12:00:00.000Z'));
    service = new CheckInsService();
  });

  afterEach(() => jest.useRealTimers());

  it('creates a check-in with generated data', () => {
    const result = service.createCheckIn(new CreateCheckInDto(userId, 30));

    expect(result).toEqual({
      id: expect.any(String),
      userId,
      durationInMinutes: 30,
      createdAt: new Date('2026-07-12T12:00:00.000Z'),
    });
  });

  it('rejects a second check-in for the same user on the same day', () => {
    const dto = new CreateCheckInDto(userId, 30);
    service.createCheckIn(dto);

    expect(() => service.createCheckIn(dto)).toThrow(
      'User has already checked in today',
    );
  });

  it('allows different users to check in on the same day', () => {
    service.createCheckIn(new CreateCheckInDto(userId, 30));

    expect(() =>
      service.createCheckIn(
        new CreateCheckInDto('3fc8b70a-f5b1-4db2-a25a-10f1db24c912', 45),
      ),
    ).not.toThrow();
  });

  it('allows the same user to check in on the next day', () => {
    const dto = new CreateCheckInDto(userId, 30);
    service.createCheckIn(dto);
    jest.setSystemTime(new Date('2026-07-13T12:00:00.000Z'));

    expect(() => service.createCheckIn(dto)).not.toThrow();
  });
});
