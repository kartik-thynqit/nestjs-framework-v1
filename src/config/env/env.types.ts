/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

export interface EnvironmentShape {
  NODE_ENV?: string;
  APP_NAME?: string;
  APP_PORT?: number;
  APP_GLOBAL_PREFIX?: string;
  APP_CORS_ENABLED?: boolean;
  APP_CORS_CREDENTIALS?: boolean;
  DB_DEFAULT_CONNECTION?: string;
  DB_FALLBACK_TO_MEMORY?: boolean;
  DB_RETRY_ATTEMPTS?: number;
  DB_RETRY_DELAY_MS?: number;
  DB_CONNECTION_TIMEOUT_MS?: number;
  DB_MONGODB_TYPE?: string;
  DB_MONGODB_URI?: string;
  DB_POSTGRES_TYPE?: string;
  DB_POSTGRES_HOST?: string;
  DB_POSTGRES_PORT?: number;
  DB_POSTGRES_USER?: string;
  DB_POSTGRES_PASS?: string;
  DB_POSTGRES_NAME?: string;
  DB_POSTGRES_SYNC?: boolean;
  DB_MYSQL_TYPE?: string;
  DB_MYSQL_HOST?: string;
  DB_MYSQL_PORT?: number;
  DB_MYSQL_USER?: string;
  DB_MYSQL_PASS?: string;
  DB_MYSQL_NAME?: string;
  DB_MYSQL_SYNC?: boolean;
  PRODUCT_DB_CONNECTION?: string;
  TRANSPORT_GRAPHQL_ENABLED?: boolean;
  TRANSPORT_WEBSOCKET_ENABLED?: boolean;
}
