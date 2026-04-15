import { Injectable } from '@nestjs/common';
import { ConfigService } from '../../../config/config.service';
import { ConnectionManager } from '../../../database/manager/connection-manager';

@Injectable()
export class HealthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly connectionManager: ConnectionManager,
  ) {}

  getStatus() {
    const appConfig = this.configService.getAppConfig();
    const databaseConfig = this.configService.getDatabaseConfig();

    return {
      name: appConfig.name,
      environment: appConfig.environment,
      uptime: process.uptime(),
      database: {
        fallbackToMemory: databaseConfig.fallbackToMemory,
        configuredConnections: databaseConfig.connections.map((connection) => connection.name),
        statuses: this.connectionManager.getStatuses(),
      },
      transports: this.buildTransportStatus(),
    };
  }

  getTransportStatus() {
    return {
      name: this.configService.getAppConfig().name,
      transports: this.buildTransportStatus(),
    };
  }

  private buildTransportStatus() {
    const appConfig = this.configService.getAppConfig();
    const transportConfig = this.configService.getTransportConfig();

    return {
      rest: {
        enabled: true,
        status: 'up',
        endpoint: `/${appConfig.globalPrefix}/health`,
      },
      graphql: {
        enabled: transportConfig.graphql.enabled,
        status: transportConfig.graphql.enabled ? 'up' : 'disabled',
        endpoint: '/graphql',
      },
      websocket: {
        enabled: transportConfig.websocket.enabled,
        status: transportConfig.websocket.enabled ? 'up' : 'disabled',
        endpoint: '/ws',
      },
    };
  }
}
