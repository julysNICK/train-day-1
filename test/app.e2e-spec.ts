import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Application (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => app.close());

  it('GET / returns the welcome message', async () => {
    await request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  describe('check-ins', () => {
    it('POST /check-ins creates a check-in', async () => {
      const payload = {
        userId: '76e250bb-bb7f-4f9f-971f-1b084cb4ea19',
        durationInMinutes: 30,
      };

      const response = await request(app.getHttpServer())
        .post('/check-ins')
        .send(payload)
        .expect(201);

      expect(response.body).toMatchObject({
        id: expect.any(String),
        ...payload,
        createdAt: expect.any(String),
      });
    });

    it.each([
      ['an invalid UUID', { userId: 'invalid', durationInMinutes: 30 }],
      [
        'a duration above the maximum',
        {
          userId: '76e250bb-bb7f-4f9f-971f-1b084cb4ea19',
          durationInMinutes: 61,
        },
      ],
    ])('rejects %s', async (_case, payload) => {
      await request(app.getHttpServer())
        .post('/check-ins')
        .send(payload)
        .expect(400);
    });
  });

  describe('dermacations', () => {
    const payload = {
      name: 'North Zone',
      coordinates: [
        { lat: 0, lng: 0 },
        { lat: 0, lng: 1 },
        { lat: 1, lng: 0 },
      ],
    };

    it('creates, lists and retrieves a demarcation', async () => {
      const created = await request(app.getHttpServer())
        .post('/dermacations')
        .send(payload)
        .expect(201);

      expect(created.body).toMatchObject({
        id: expect.any(String),
        ...payload,
        createdAt: expect.any(String),
      });

      const list = await request(app.getHttpServer())
        .get('/dermacations')
        .expect(200);
      expect(list.body).toEqual([created.body]);

      const found = await request(app.getHttpServer())
        .get(`/dermacations/${created.body.id}`)
        .expect(200);
      expect(found.body).toEqual(created.body);
    });

    it('rejects a polygon with fewer than three coordinates', async () => {
      await request(app.getHttpServer())
        .post('/dermacations')
        .send({ ...payload, coordinates: payload.coordinates.slice(0, 2) })
        .expect(400);
    });

    it('returns an empty response for a demarcation that does not exist', async () => {
      const response = await request(app.getHttpServer())
        .get('/dermacations/unknown')
        .expect(200);

      expect(response.text).toBe('');
    });
  });
});
