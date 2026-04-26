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
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });

    it('should create hello payload', () => {
      expect(appController.createHello('Nest')).toEqual({
        action: 'create',
        message: 'Created hello for Nest',
      });
    });

    it('should update hello payload', () => {
      expect(appController.updateHello('Nest')).toEqual({
        action: 'update',
        message: 'Updated hello for Nest',
      });
    });
  });
});
