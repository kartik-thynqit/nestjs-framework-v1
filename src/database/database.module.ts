import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module';
import { MongoConnection } from './connections/mongo.connection';
import { PostgresConnection } from './connections/postgres.connection';
import { DatabaseInitializer } from './database.initializer';
import { ConnectionManager } from './manager/connection-manager';
import { RepositoryFactory } from './repositories/repository.factory';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    DatabaseInitializer,
    ConnectionManager,
    MongoConnection,
    PostgresConnection,
    RepositoryFactory,
  ],
  exports: [ConnectionManager, RepositoryFactory],
})
export class DatabaseModule {}
