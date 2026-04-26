import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe.skip('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/hello/world (GET)', () => {
    return request(app.getHttpAdapter().getInstance())
      .get('/hello/world')
      .expect(200)
      .expect('Hello World!');
  });

  it('/hello/create (POST)', () => {
    return request(app.getHttpAdapter().getInstance())
      .post('/hello/create')
      .send({ name: 'Nest' })
      .expect(201)
      .expect({
        action: 'create',
        message: 'Created hello for Nest',
      });
  });

  it('/hello/update (PUT)', () => {
    return request(app.getHttpAdapter().getInstance())
      .put('/hello/update')
      .send({ name: 'Nest' })
      .expect(200)
      .expect({
        action: 'update',
        message: 'Updated hello for Nest',
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
