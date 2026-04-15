import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getFrameworkSummary() {
    return {
      name: 'nestjs-framework-template',
      layers: ['config', 'database', 'api', 'shared', 'transports'],
    };
  }
}
