import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '../../../config/config.service';
import { ConnectionManager } from '../../../database/manager/connection-manager';
import { HealthService } from './health.service';

describe('HealthService', () => {
  let service: HealthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HealthService, ConfigService, ConnectionManager],
    }).compile();

    service = module.get(HealthService);
  });

  it('should expose baseline app health information', () => {
    const health = service.getStatus();

    expect(health.name).toBeDefined();
    expect(health.database).toBeDefined();
    expect(health.transports.rest.status).toBe('up');
  });
});
