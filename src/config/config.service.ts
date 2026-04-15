/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

import { Injectable } from '@nestjs/common';
import { AppConfig, createAppConfig } from './app.config';

@Injectable()
export class ConfigService {
  private readonly config: AppConfig = createAppConfig();

  getConfig(): AppConfig {
    return this.config;
  }

  getAppConfig(): AppConfig['app'] {
    return this.config.app;
  }

  getDatabaseConfig(): AppConfig['database'] {
    return this.config.database;
  }

  getTransportConfig(): AppConfig['transports'] {
    return this.config.transports;
  }

  getFeatureDatabaseConnection(featureName: string): string | undefined {
    return this.config.features[featureName]?.connection;
  }
}
