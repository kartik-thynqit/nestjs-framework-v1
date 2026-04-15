import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '../config/config.service';
import { MongoConnection } from './connections/mongo.connection';
import { PostgresConnection } from './connections/postgres.connection';
import { DatabaseName } from './enums/database-name.enum';
import { DatabaseType } from './enums/database-type.enum';
import { DatabaseOptions } from './interfaces/database-options.interface';
import { ConnectionManager } from './manager/connection-manager';

@Injectable()
export class DatabaseInitializer implements OnModuleInit {
  private readonly logger = new Logger(DatabaseInitializer.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly connectionManager: ConnectionManager,
    private readonly mongoConnection: MongoConnection,
    private readonly postgresConnection: PostgresConnection,
  ) {}

  async onModuleInit(): Promise<void> {
    const { connections } = this.configService.getDatabaseConfig();

    for (const connection of connections) {
      try {
        const initializedConnection = await this.initializeConnection(connection);
        this.connectionManager.setConnection(connection.name, initializedConnection);
        this.logger.log(`Database connection registered for ${connection.name}.`);
      } catch (error) {
        const reason = error instanceof Error ? error.message : 'Unknown database initialization error';
        this.connectionManager.setStatus(connection.name, `error:${reason}`);
        this.logger.error(`Failed to initialize ${connection.name}: ${reason}`);
      }
    }
  }

  private async initializeConnection(connection: DatabaseOptions): Promise<unknown> {
    if (connection.type === DatabaseType.MONGO) {
      return this.mongoConnection.connect(connection);
    }

    if (connection.type === DatabaseType.POSTGRES || connection.type === DatabaseType.MYSQL) {
      return this.postgresConnection.connect(connection);
    }

    this.connectionManager.setStatus(connection.name ?? DatabaseName.MONGODB, 'unsupported');
    throw new Error(`Unsupported database type: ${connection.type}`);
  }
}
