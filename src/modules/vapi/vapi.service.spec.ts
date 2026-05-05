import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { VapiService } from './vapi.service';
import { of, throwError } from 'rxjs';

describe('VapiService', () => {
  let service: VapiService;
  let mockHttpService: any;
  let mockConfigService: any;

  beforeEach(async () => {
    mockHttpService = {
      post: jest.fn(),
    };

    mockConfigService = {
      get: jest.fn((key: string) => {
        if (key === 'VAPI_API_KEY') return 'test-api-key';
        if (key === 'VAPI_PHONE_NUMBER_ID') return 'phone-number-id-123';
        return undefined;
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VapiService,
        { provide: HttpService, useValue: mockHttpService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<VapiService>(VapiService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createAssistant', () => {
    it('should create an assistant for a user', async () => {
      const mockResponse = {
        data: { id: 'assistant-123', name: 'Gym Buddy for john@example.com' },
      };
      mockHttpService.post.mockReturnValueOnce(of(mockResponse));

      const result = await service.createAssistant('john@example.com');

      expect(mockHttpService.post).toHaveBeenCalledWith(
        'https://api.vapi.ai/assistant',
        expect.objectContaining({
          name: 'Gym Buddy for john@example.com',
          model: expect.objectContaining({
            provider: 'openai',
            model: 'gpt-4.1',
          }),
        }),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        }),
      );
      expect(result).toEqual(mockResponse.data);
    });

    it('should include system prompt in assistant creation', async () => {
      const mockResponse = { data: { id: 'assistant-123' } };
      mockHttpService.post.mockReturnValueOnce(of(mockResponse));

      await service.createAssistant('test@example.com');

      const callArgs = mockHttpService.post.mock.calls[0][1];
      expect(callArgs.model.messages).toBeDefined();
      expect(Array.isArray(callArgs.model.messages)).toBe(true);
      expect(callArgs.model.messages[0].role).toBe('system');
      expect(typeof callArgs.model.messages[0].content).toBe('string');
    });

    it('should use nova-2 deepgram model', async () => {
      const mockResponse = { data: { id: 'assistant-123' } };
      mockHttpService.post.mockReturnValueOnce(of(mockResponse));

      await service.createAssistant('test@example.com');

      const callArgs = mockHttpService.post.mock.calls[0][1];
      expect(callArgs.transcriber.model).toBe('nova-2');
    });

    it('should throw error on creation failure', async () => {
      const error = new Error('API Error');
      mockHttpService.post.mockReturnValueOnce(throwError(() => error));

      await expect(service.createAssistant('john@example.com')).rejects.toThrow(
        'API Error',
      );
    });
  });

  describe('startPhoneCall', () => {
    it('should initiate a phone call with correct structure', async () => {
      const mockResponse = {
        data: { id: 'call-123', status: 'initiated' },
      };
      mockHttpService.post.mockReturnValueOnce(of(mockResponse));

      const result = await service.startPhoneCall(
        'assistant-123',
        '+1234567890',
      );

      expect(mockHttpService.post).toHaveBeenCalledWith(
        'https://api.vapi.ai/call/phone',
        expect.objectContaining({
          assistantId: 'assistant-123',
          phoneNumberId: 'phone-number-id-123',
          customer: { number: '+1234567890' },
        }),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        }),
      );
      expect(result).toEqual(mockResponse.data);
    });

    it('should throw error on phone call failure', async () => {
      const error = new Error('Phone call failed');
      mockHttpService.post.mockReturnValueOnce(throwError(() => error));

      await expect(
        service.startPhoneCall('assistant-123', '+1234567890'),
      ).rejects.toThrow('Phone call failed');
    });
  });

  describe('sendChatMessage', () => {
    it('should send a chat message to correct endpoint', async () => {
      const mockResponse = {
        data: { output: 'Great workout plan!' },
      };
      mockHttpService.post.mockReturnValueOnce(of(mockResponse));

      const result = await service.sendChatMessage(
        'assistant-123',
        'Hello Gym Buddy',
      );

      expect(mockHttpService.post).toHaveBeenCalledWith(
        'https://api.vapi.ai/chat',
        expect.objectContaining({
          assistantId: 'assistant-123',
          input: 'Hello Gym Buddy',
        }),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        }),
      );
      expect(result).toEqual(mockResponse.data);
    });

    it('should throw error on send failure', async () => {
      const error = new Error('Send failed');
      mockHttpService.post.mockReturnValueOnce(throwError(() => error));

      await expect(
        service.sendChatMessage('assistant-123', 'Hello'),
      ).rejects.toThrow('Send failed');
    });
  });

  describe('handleWebhook', () => {
    it('should handle call-started event', async () => {
      const result = await service.handleWebhook({
        type: 'call-started',
        callId: 'call-123',
      });
      expect(result).toBeUndefined();
    });

    it('should handle call-ended event', async () => {
      const result = await service.handleWebhook({
        type: 'call-ended',
        callId: 'call-123',
      });
      expect(result).toBeUndefined();
    });

    it('should handle transcript-updated event', async () => {
      const result = await service.handleWebhook({
        type: 'transcript-updated',
        callId: 'call-123',
        transcript: 'New transcript',
      });
      expect(result).toBeUndefined();
    });

    it('should handle message-received event', async () => {
      const result = await service.handleWebhook({
        type: 'message-received',
        message: 'User message',
      });
      expect(result).toBeUndefined();
    });

    it('should handle unknown webhook type', async () => {
      const result = await service.handleWebhook({
        type: 'unknown-type',
        data: 'some data',
      });
      expect(result).toBeUndefined();
    });
  });

  describe('getSystemPrompt', () => {
    it('should return a system prompt string', () => {
      const prompt = (service as any).getSystemPrompt();
      expect(typeof prompt).toBe('string');
      expect(prompt.length).toBeGreaterThan(0);
    });

    it('should include key gym trainer behaviors in prompt', () => {
      const prompt = (service as any).getSystemPrompt();
      expect(prompt).toContain('Gym Buddy');
      expect(prompt).toContain('MOTIVATE');
      expect(prompt).toContain('EDUCATE');
      expect(prompt).toContain('GUIDE');
      expect(prompt).toContain('SUPPORT');
    });
  });

  describe('API Key handling', () => {
    it('should use API key from config service', async () => {
      const mockResponse = { data: { id: 'assistant-123' } };
      mockHttpService.post.mockReturnValueOnce(of(mockResponse));

      await service.createAssistant('test@example.com');

      expect(mockConfigService.get).toHaveBeenCalledWith('VAPI_API_KEY');
    });

    it('should use empty string if API key not configured', async () => {
      mockConfigService.get.mockReturnValue(undefined);

      const module: TestingModule = await Test.createTestingModule({
        providers: [
          VapiService,
          { provide: HttpService, useValue: mockHttpService },
          { provide: ConfigService, useValue: mockConfigService },
        ],
      }).compile();

      const testService = module.get<VapiService>(VapiService);
      expect(testService).toBeDefined();
    });
  });
});
