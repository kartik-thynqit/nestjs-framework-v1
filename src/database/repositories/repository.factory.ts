/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

import { Injectable, Type } from '@nestjs/common';
import { ConfigService } from '../../config/config.service';
import { MongoConnection } from '../connections/mongo.connection';
import { PostgresConnection } from '../connections/postgres.connection';
import { getEntityConfig } from '../decorators/entity-config.decorator';
import { DatabaseName } from '../enums/database-name.enum';
import { DatabaseType } from '../enums/database-type.enum';
import { ConnectionManager } from '../manager/connection-manager';
import { BaseRepository } from './base.repository';
import { MemoryRepository } from './memory.repository';
import { MongoRepository } from './mongo.repository';
import { SqlRepository } from './sql.repository';

@Injectable()
export class RepositoryFactory {
  private readonly memoryRepositories = new Map<string, BaseRepository<unknown>>();

  constructor(
    private readonly connectionManager: ConnectionManager,
    private readonly configService: ConfigService,
    private readonly mongoConnection: MongoConnection,
    private readonly postgresConnection: PostgresConnection,
  ) {}

  getRepository<T>(entity: Type<T>): BaseRepository<T> {
    const config = getEntityConfig(entity) ?? {};
    const databaseConfig = this.configService.getDatabaseConfig();
    const selectedConnection =
      this.resolveConnectionFromEnv(config.connectionEnv) ??
      config.database ??
      databaseConfig.defaultConnection;
    const connection = this.connectionManager.getConnection(selectedConnection);

    if (!connection) {
      if (databaseConfig.fallbackToMemory) {
        return this.getMemoryRepository<T>(entity);
      }

      throw new Error(`No connection is available for ${selectedConnection}.`);
    }

    const targetDatabase = databaseConfig.connections.find((item) => item.name === selectedConnection);
    if (!targetDatabase) {
      return this.getMemoryRepository<T>(entity);
    }

    if (targetDatabase.type === DatabaseType.MONGO) {
      const model = this.mongoConnection.registerEntity(connection, entity);
      return new MongoRepository<T>(model);
    }

    const repository = this.postgresConnection.registerEntity(connection, entity);
    return new SqlRepository<T>(repository);
  }

  private getMemoryRepository<T>(entity: Type<T>): BaseRepository<T> {
    const key = entity.name;
    if (!this.memoryRepositories.has(key)) {
      this.memoryRepositories.set(key, new MemoryRepository<any>());
    }

    return this.memoryRepositories.get(key) as BaseRepository<T>;
  }

  private resolveConnectionFromEnv(connectionEnv?: string): DatabaseName | undefined {
    if (!connectionEnv) {
      return undefined;
    }

    return this.configService.getFeatureDatabaseConnection(connectionEnv.toLowerCase().replace('_db_connection', '')) as
      | DatabaseName
      | undefined;
  }
}
