/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

import { BadRequestException } from '@nestjs/common';
import { DatabaseName } from '../../database/enums/database-name.enum';
import { DatabaseType } from '../../database/enums/database-type.enum';
import { EnvironmentShape } from './env.types';

function ensureEnum<T extends Record<string, string>>(
  value: string | undefined,
  enumType: T,
  key: string,
): string | undefined {
  if (!value) {
    return value;
  }

  if (!Object.values(enumType).includes(value)) {
    throw new BadRequestException(`Invalid value for ${key}: ${value}`);
  }

  return value;
}

function ensureRequired(condition: boolean, message: string): void {
  if (!condition) {
    throw new BadRequestException(message);
  }
}

export function validateEnvironment(env: EnvironmentShape): EnvironmentShape {
  ensureEnum(env.DB_DEFAULT_CONNECTION, DatabaseName, 'DB_DEFAULT_CONNECTION');
  ensureEnum(env.PRODUCT_DB_CONNECTION, DatabaseName, 'PRODUCT_DB_CONNECTION');
  ensureEnum(env.DB_MONGODB_TYPE, DatabaseType, 'DB_MONGODB_TYPE');
  ensureEnum(env.DB_POSTGRES_TYPE, DatabaseType, 'DB_POSTGRES_TYPE');
  ensureEnum(env.DB_MYSQL_TYPE, DatabaseType, 'DB_MYSQL_TYPE');

  if (env.DB_MONGODB_TYPE) {
    ensureRequired(Boolean(env.DB_MONGODB_URI), 'DB_MONGODB_URI is required when DB_MONGODB_TYPE is configured.');
  }

  if (env.DB_POSTGRES_TYPE) {
    ensureRequired(Boolean(env.DB_POSTGRES_HOST), 'DB_POSTGRES_HOST is required when postgres is enabled.');
    ensureRequired(Boolean(env.DB_POSTGRES_PORT), 'DB_POSTGRES_PORT is required when postgres is enabled.');
    ensureRequired(Boolean(env.DB_POSTGRES_USER), 'DB_POSTGRES_USER is required when postgres is enabled.');
    ensureRequired(Boolean(env.DB_POSTGRES_PASS), 'DB_POSTGRES_PASS is required when postgres is enabled.');
    ensureRequired(Boolean(env.DB_POSTGRES_NAME), 'DB_POSTGRES_NAME is required when postgres is enabled.');
  }

  if (env.DB_MYSQL_TYPE) {
    ensureRequired(Boolean(env.DB_MYSQL_HOST), 'DB_MYSQL_HOST is required when mysql is enabled.');
    ensureRequired(Boolean(env.DB_MYSQL_PORT), 'DB_MYSQL_PORT is required when mysql is enabled.');
    ensureRequired(Boolean(env.DB_MYSQL_USER), 'DB_MYSQL_USER is required when mysql is enabled.');
    ensureRequired(Boolean(env.DB_MYSQL_PASS), 'DB_MYSQL_PASS is required when mysql is enabled.');
    ensureRequired(Boolean(env.DB_MYSQL_NAME), 'DB_MYSQL_NAME is required when mysql is enabled.');
  }

  return env;
}
