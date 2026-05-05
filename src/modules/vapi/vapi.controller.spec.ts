import { Test, TestingModule } from '@nestjs/testing';
import { HttpException } from '@nestjs/common';
import { VapiController } from './vapi.controller';
import { VapiService } from './vapi.service';

describe('VapiController', () => {
  let controller: VapiController;
  let mockVapiService: any;

  beforeEach(async () => {
    mockVapiService = {
      handleWebhook: jest.fn().mockResolvedValue({ ok: true }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [VapiController],
      providers: [{ provide: VapiService, useValue: mockVapiService }],
    }).compile();

    controller = module.get<VapiController>(VapiController);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('handleWebhook', () => {
    it('should process webhook payload', async () => {
      const payload = { type: 'transcript', callId: 'c1' };
      const result = await controller.handleWebhook(payload);
      expect(mockVapiService.handleWebhook).toHaveBeenCalledWith(payload);
      expect(result).toEqual({ ok: true });
    });

    it('should wrap Error in HttpException', async () => {
      mockVapiService.handleWebhook.mockRejectedValueOnce(new Error('bad'));
      await expect(
        controller.handleWebhook({ type: 'x', callId: 'c1' }),
      ).rejects.toThrow(HttpException);
    });

    it('should wrap non-Error in HttpException', async () => {
      mockVapiService.handleWebhook.mockRejectedValueOnce('string-err');
      await expect(
        controller.handleWebhook({ type: 'x', callId: 'c1' }),
      ).rejects.toThrow(HttpException);
    });
  });

  describe('startCall', () => {
    it('should return call initiated message', async () => {
      const result = await controller.startCall('user-1');
      expect(result).toEqual({ message: 'Call initiated', userId: 'user-1' });
    });
  });

  describe('sendMessage', () => {
    it('should return message sent', async () => {
      const result = await controller.sendMessage('user-1', 'hi');
      expect(result).toEqual({ message: 'Message sent', userId: 'user-1' });
    });
  });
});
