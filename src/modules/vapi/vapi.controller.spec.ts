import { Test, TestingModule } from '@nestjs/testing';
import { HttpException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { VapiController } from './vapi.controller';
import { VapiService } from './vapi.service';
import { User } from '../../entities/user.entity';

describe('VapiController', () => {
  let controller: VapiController;
  let mockVapiService: any;
  let mockUserRepository: any;

  const mockUser: Partial<User> = {
    id: 'user-1',
    email: 'test@example.com',
    name: 'Test User',
    phone: '+1234567890',
    vapiAssistantId: 'assistant-123',
  };

  beforeEach(async () => {
    mockVapiService = {
      handleWebhook: jest.fn().mockResolvedValue({ ok: true }),
      startPhoneCall: jest
        .fn()
        .mockResolvedValue({ id: 'call-123', status: 'initiated' }),
      sendChatMessage: jest
        .fn()
        .mockResolvedValue({ output: 'Great workout plan!' }),
    };

    mockUserRepository = {
      findOne: jest.fn().mockResolvedValue(mockUser),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [VapiController],
      providers: [
        { provide: VapiService, useValue: mockVapiService },
        { provide: getRepositoryToken(User), useValue: mockUserRepository },
      ],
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
    it('should initiate a call for a valid user', async () => {
      const result = await controller.startCall('user-1');
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id: 'user-1' },
      });
      expect(mockVapiService.startPhoneCall).toHaveBeenCalledWith(
        'assistant-123',
        '+1234567890',
      );
      expect(result).toEqual({ id: 'call-123', status: 'initiated' });
    });

    it('should throw 404 if user not found', async () => {
      mockUserRepository.findOne.mockResolvedValueOnce(null);
      await expect(controller.startCall('bad-id')).rejects.toThrow(
        HttpException,
      );
    });

    it('should throw 400 if user has no VAPI assistant', async () => {
      mockUserRepository.findOne.mockResolvedValueOnce({
        ...mockUser,
        vapiAssistantId: null,
      });
      await expect(controller.startCall('user-1')).rejects.toThrow(
        HttpException,
      );
    });

    it('should throw 400 if user has no phone number', async () => {
      mockUserRepository.findOne.mockResolvedValueOnce({
        ...mockUser,
        phone: null,
      });
      await expect(controller.startCall('user-1')).rejects.toThrow(
        HttpException,
      );
    });
  });

  describe('sendMessage', () => {
    it('should send a chat message for a valid user', async () => {
      const result = await controller.sendMessage(
        'user-1',
        'Give me a workout',
      );
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id: 'user-1' },
      });
      expect(mockVapiService.sendChatMessage).toHaveBeenCalledWith(
        'assistant-123',
        'Give me a workout',
      );
      expect(result).toEqual({ output: 'Great workout plan!' });
    });

    it('should throw 404 if user not found', async () => {
      mockUserRepository.findOne.mockResolvedValueOnce(null);
      await expect(controller.sendMessage('bad-id', 'hi')).rejects.toThrow(
        HttpException,
      );
    });

    it('should throw 400 if user has no VAPI assistant', async () => {
      mockUserRepository.findOne.mockResolvedValueOnce({
        ...mockUser,
        vapiAssistantId: null,
      });
      await expect(controller.sendMessage('user-1', 'hi')).rejects.toThrow(
        HttpException,
      );
    });
  });
});
