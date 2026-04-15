/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

import { DatabaseName } from '../database/enums/database-name.enum';
import { DatabaseType } from '../database/enums/database-type.enum';
import { DatabaseOptions } from '../database/interfaces/database-options.interface';
import { APP_DEFAULT_NAME, DEFAULT_GLOBAL_PREFIX, DEFAULT_HTTP_PORT } from '../shared/constants/app.constants';
import { DEFAULT_DATABASE_RETRY_ATTEMPTS, DEFAULT_DATABASE_RETRY_DELAY, DEFAULT_DATABASE_TIMEOUT } from '../shared/constants/db.constants';
import { loadEnvironment } from './env/env.loader';
import { validateEnvironment } from './env/env.schema';
import { EnvironmentShape } from './env/env.types';

export interface AppConfig {
  app: {
    name: string;
    port: number;
    globalPrefix: string;
    cors: {
      enabled: boolean;
      credentials: boolean;
    };
    environment: string;
  };
  database: {
    defaultConnection: DatabaseName;
    fallbackToMemory: boolean;
    connections: DatabaseOptions[];
  };
  features: {
    product: {
      connection?: DatabaseName;
    };
  };
  transports: {
    graphql: {
      enabled: boolean;
    };
    websocket: {
      enabled: boolean;
    };
  };
}

function buildDatabaseConnection(
  name: DatabaseName,
  type: DatabaseType | undefined,
  env: EnvironmentShape,
): DatabaseOptions | null {
  if (!type) {
    return null;
  }

  const baseOptions = {
    name,
    type,
    retryAttempts: env.DB_RETRY_ATTEMPTS ?? DEFAULT_DATABASE_RETRY_ATTEMPTS,
    retryDelayMs: env.DB_RETRY_DELAY_MS ?? DEFAULT_DATABASE_RETRY_DELAY,
    connectionTimeoutMs: env.DB_CONNECTION_TIMEOUT_MS ?? DEFAULT_DATABASE_TIMEOUT,
  };

  if (name === DatabaseName.MONGODB) {
    return {
      ...baseOptions,
      uri: env.DB_MONGODB_URI,
    };
  }

  if (name === DatabaseName.POSTGRES) {
    return {
      ...baseOptions,
      host: env.DB_POSTGRES_HOST,
      port: env.DB_POSTGRES_PORT,
      username: env.DB_POSTGRES_USER,
      password: env.DB_POSTGRES_PASS,
      database: env.DB_POSTGRES_NAME,
      synchronize: env.DB_POSTGRES_SYNC,
    };
  }

  return {
    ...baseOptions,
    host: env.DB_MYSQL_HOST,
    port: env.DB_MYSQL_PORT,
    username: env.DB_MYSQL_USER,
    password: env.DB_MYSQL_PASS,
    database: env.DB_MYSQL_NAME,
    synchronize: env.DB_MYSQL_SYNC,
  };
}

export function createAppConfig(): AppConfig {
  const env = validateEnvironment(loadEnvironment());
  const connections = [
    buildDatabaseConnection(DatabaseName.MONGODB, env.DB_MONGODB_TYPE as DatabaseType | undefined, env),
    buildDatabaseConnection(DatabaseName.POSTGRES, env.DB_POSTGRES_TYPE as DatabaseType | undefined, env),
    buildDatabaseConnection(DatabaseName.MYSQL, env.DB_MYSQL_TYPE as DatabaseType | undefined, env),
  ].filter((connection): connection is DatabaseOptions => connection !== null);

  return {
    app: {
      name: env.APP_NAME ?? APP_DEFAULT_NAME,
      port: env.APP_PORT ?? DEFAULT_HTTP_PORT,
      globalPrefix: env.APP_GLOBAL_PREFIX ?? DEFAULT_GLOBAL_PREFIX,
      cors: {
        enabled: env.APP_CORS_ENABLED ?? true,
        credentials: env.APP_CORS_CREDENTIALS ?? false,
      },
      environment: env.NODE_ENV ?? 'development',
    },
    database: {
      defaultConnection: (env.DB_DEFAULT_CONNECTION as DatabaseName) ?? DatabaseName.MONGODB,
      fallbackToMemory: env.DB_FALLBACK_TO_MEMORY ?? true,
      connections,
    },
    features: {
      product: {
        connection: env.PRODUCT_DB_CONNECTION as DatabaseName | undefined,
      },
    },
    transports: {
      graphql: {
        enabled: env.TRANSPORT_GRAPHQL_ENABLED ?? false,
      },
      websocket: {
        enabled: env.TRANSPORT_WEBSOCKET_ENABLED ?? false,
      },
    },
  };
}
