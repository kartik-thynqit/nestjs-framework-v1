import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getFrameworkSummary() {
    return this.appService.getFrameworkSummary();
  }
}
