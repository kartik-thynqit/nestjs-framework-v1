/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

import { Global, Module } from '@nestjs/common';
import { ConfigService } from './config.service';

@Global()
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}
