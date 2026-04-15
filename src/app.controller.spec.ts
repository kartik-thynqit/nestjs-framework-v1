import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return the framework summary', () => {
      expect(appController.getFrameworkSummary()).toEqual({
        name: 'nestjs-framework-template',
        layers: ['config', 'database', 'api', 'shared', 'transports'],
      });
    });
  });
});
