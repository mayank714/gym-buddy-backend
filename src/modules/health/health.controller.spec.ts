import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('health', () => {
    it('should return health status', () => {
      const result = controller.health();

      expect(result).toBeDefined();
      expect(result.status).toBe('ok');
      expect(result.message).toBe('Gym Buddy Server is running 🏋️');
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it('should return current timestamp', () => {
      const beforeCall = new Date();
      const result = controller.health();
      const afterCall = new Date();

      expect(result.timestamp.getTime()).toBeGreaterThanOrEqual(
        beforeCall.getTime(),
      );
      expect(result.timestamp.getTime()).toBeLessThanOrEqual(
        afterCall.getTime(),
      );
    });

    it('should contain all required properties', () => {
      const result = controller.health();

      expect(result).toHaveProperty('status');
      expect(result).toHaveProperty('message');
      expect(result).toHaveProperty('timestamp');
    });
  });
});
