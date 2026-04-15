import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { GraphqlModule } from './transports/graphql/graphql.module';
import { RestModule } from './transports/rest/rest.module';
import { WebsocketModule } from './transports/websocket/websocket.module';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    RestModule,
    GraphqlModule,
    WebsocketModule,
  ],
})
export class AppModule {}
