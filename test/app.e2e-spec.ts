import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { HttpExceptionFilter } from '../src/api/common/filters/http-exception.filter';
import { ResponseInterceptor } from '../src/api/common/interceptors/response.interceptor';
import { TrimStringsPipe } from '../src/api/common/pipes/trim-strings.pipe';
import { ConfigService } from '../src/config/config.service';

describe('Framework baseline (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    const configService = app.get(ConfigService);
    app.setGlobalPrefix(configService.getAppConfig().globalPrefix);
    app.useGlobalFilters(new HttpExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());
    app.useGlobalPipes(new TrimStringsPipe());
    await app.init();
  });

  it('/api/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/health')
      .expect(200)
      .expect(({ body }) => {
        expect(body.success).toBe(true);
        expect(body.data.database.fallbackToMemory).toBe(true);
      });
  });

  it('/api/users (POST)', async () => {
    const response = await request(app.getHttpServer()).post('/api/users').send({
      name: 'Template User',
      email: 'template@example.com',
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe('template@example.com');
  });

  it('/api/health/transports (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/health/transports')
      .expect(200)
      .expect(({ body }) => {
        expect(body.success).toBe(true);
        expect(body.data.transports.rest.status).toBe('up');
        expect(body.data.transports.graphql.status).toBe('disabled');
        expect(body.data.transports.websocket.status).toBe('disabled');
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
