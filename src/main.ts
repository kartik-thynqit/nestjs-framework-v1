/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { HttpExceptionFilter } from './api/common/filters/http-exception.filter';
import { ResponseInterceptor } from './api/common/interceptors/response.interceptor';
import { TrimStringsPipe } from './api/common/pipes/trim-strings.pipe';
import { AppModule } from './app.module';
import { ConfigService } from './config/config.service';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const appConfig = configService.getAppConfig();

  if (appConfig.globalPrefix) {
    app.setGlobalPrefix(appConfig.globalPrefix);
  }

  app.enableCors({
    origin: appConfig.cors.enabled,
    credentials: appConfig.cors.credentials,
  });
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalPipes(new TrimStringsPipe());

  await app.listen(appConfig.port);
  logger.log(`Server running at http://localhost:${appConfig.port}/${appConfig.globalPrefix}`);
}

bootstrap();
