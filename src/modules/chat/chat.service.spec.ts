import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ChatService } from './chat.service';
import { Conversation } from '../../entities/conversation.entity';
import { User } from '../../entities/user.entity';
import { VapiService } from '../vapi/vapi.service';

describe('ChatService', () => {
  let service: ChatService;
  let mockConversationRepository: any;
  let mockUserRepository: any;
  let mockVapiService: any;

  const mockUser: Partial<User> = {
    id: 'user-1',
    email: 'test@example.com',
    name: 'Test User',
    vapiAssistantId: 'assistant-123',
  };

  const mockConversation: Conversation = {
    id: '1',
    userId: 'user-1',
    messages: JSON.stringify([]),
    status: 'active',
    startedAt: new Date(),
    endedAt: undefined,
    duration: undefined,
    transcript: undefined,
    exerciseRecommendations: undefined,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockConversationRepository = {
      create: jest.fn().mockReturnValue(mockConversation),
      save: jest.fn().mockResolvedValue(mockConversation),
      find: jest.fn().mockResolvedValue([mockConversation]),
      findOne: jest
        .fn()
        .mockImplementation(() => Promise.resolve({ ...mockConversation })),
      delete: jest.fn().mockResolvedValue({ affected: 1 }),
    };

    mockUserRepository = {
      findOne: jest.fn().mockResolvedValue(mockUser),
    };

    mockVapiService = {
      createAssistant: jest.fn().mockResolvedValue({ id: 'assistant-123' }),
      sendChatMessage: jest
        .fn()
        .mockResolvedValue({ output: 'Great workout plan!' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChatService,
        {
          provide: getRepositoryToken(Conversation),
          useValue: mockConversationRepository,
        },
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
        {
          provide: VapiService,
          useValue: mockVapiService,
        },
      ],
    }).compile();

    service = module.get<ChatService>(ChatService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createConversation', () => {
    it('should create a new conversation', async () => {
      const result = await service.createConversation('user-1');

      expect(mockConversationRepository.create).toHaveBeenCalledWith({
        userId: 'user-1',
        messages: JSON.stringify([]),
        status: 'active',
        startedAt: expect.any(Date),
      });
      expect(mockConversationRepository.save).toHaveBeenCalled();
      expect(result).toEqual(mockConversation);
    });

    it('should initialize with empty messages', async () => {
      await service.createConversation('user-1');

      const callArgs = mockConversationRepository.create.mock.calls[0][0];
      expect(JSON.parse(callArgs.messages)).toEqual([]);
    });

    it('should set status as active', async () => {
      await service.createConversation('user-1');

      const callArgs = mockConversationRepository.create.mock.calls[0][0];
      expect(callArgs.status).toBe('active');
    });
  });

  describe('getConversationHistory', () => {
    it('should return conversation history for a user', async () => {
      const result = await service.getConversationHistory('user-1');

      expect(mockConversationRepository.find).toHaveBeenCalledWith({
        where: { userId: 'user-1' },
        order: { startedAt: 'DESC' },
      });
      expect(result).toEqual([mockConversation]);
    });

    it('should return empty array if no conversations', async () => {
      mockConversationRepository.find.mockResolvedValueOnce([]);

      const result = await service.getConversationHistory('user-1');

      expect(result).toEqual([]);
    });

    it('should order conversations by date descending', async () => {
      await service.getConversationHistory('user-1');

      const callArgs = mockConversationRepository.find.mock.calls[0][0];
      expect(callArgs.order).toEqual({ startedAt: 'DESC' });
    });
  });

  describe('getConversationById', () => {
    it('should return a conversation by id', async () => {
      const result = await service.getConversationById('1');

      expect(mockConversationRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(result).toEqual(mockConversation);
    });

    it('should return null if conversation not found', async () => {
      mockConversationRepository.findOne.mockResolvedValueOnce(null);

      const result = await service.getConversationById('nonexistent');

      expect(result).toBeNull();
    });
  });

  describe('addMessage', () => {
    it('should save the user message and call Vapi for a reply', async () => {
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([]),
      };
      mockConversationRepository.findOne
        .mockResolvedValueOnce(mockConvWithMessages)
        .mockResolvedValueOnce(mockConvWithMessages);

      await service.addMessage('1', 'user', 'Hello');

      expect(mockConversationRepository.save).toHaveBeenCalled();
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id: 'user-1' },
      });
      expect(mockVapiService.sendChatMessage).toHaveBeenCalledWith(
        'assistant-123',
        'Hello',
      );
    });

    it('should save the AI reply as an assistant message', async () => {
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([]),
      };
      mockConversationRepository.findOne
        .mockResolvedValueOnce(mockConvWithMessages)
        .mockResolvedValueOnce(mockConvWithMessages);

      await service.addMessage('1', 'user', 'Hello');

      const saveCalls = mockConversationRepository.save.mock.calls;
      const lastSave = saveCalls[saveCalls.length - 1][0];
      const messages = JSON.parse(lastSave.messages);
      const assistantMsg = messages.find((m: any) => m.sender === 'assistant');
      expect(assistantMsg).toBeDefined();
      expect(assistantMsg.message).toBe('Great workout plan!');
    });

    it('should not call Vapi when sender is assistant', async () => {
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([]),
      };
      mockConversationRepository.findOne
        .mockResolvedValueOnce(mockConvWithMessages)
        .mockResolvedValueOnce(mockConvWithMessages);

      await service.addMessage('1', 'assistant', 'Here is your plan');

      expect(mockVapiService.sendChatMessage).not.toHaveBeenCalled();
    });

    it('should skip Vapi call if user has no assistant', async () => {
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([]),
      };
      mockConversationRepository.findOne
        .mockResolvedValueOnce(mockConvWithMessages)
        .mockResolvedValueOnce(mockConvWithMessages);
      mockUserRepository.findOne.mockResolvedValueOnce({
        ...mockUser,
        vapiAssistantId: null,
      });

      await service.addMessage('1', 'user', 'Hello');

      expect(mockVapiService.sendChatMessage).not.toHaveBeenCalled();
    });

    it('should still return conversation if Vapi fails', async () => {
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([]),
      };
      mockConversationRepository.findOne
        .mockResolvedValueOnce(mockConvWithMessages)
        .mockResolvedValueOnce(mockConvWithMessages);
      mockVapiService.sendChatMessage.mockRejectedValueOnce(
        new Error('Vapi error'),
      );

      await expect(
        service.addMessage('1', 'user', 'Hello'),
      ).resolves.toBeDefined();
    });

    it('should preserve existing messages', async () => {
      const existingMessage = {
        sender: 'assistant',
        message: 'Hi',
        timestamp: new Date(),
      };
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([existingMessage]),
      };
      mockConversationRepository.findOne
        .mockResolvedValueOnce(mockConvWithMessages)
        .mockResolvedValueOnce(mockConvWithMessages);

      await service.addMessage('1', 'user', 'Hello');

      const firstSaveCall = mockConversationRepository.save.mock.calls[0][0];
      const messages = JSON.parse(firstSaveCall.messages);
      expect(messages.length).toBeGreaterThanOrEqual(2);
    });

    it('should throw if conversation not found', async () => {
      mockConversationRepository.findOne.mockResolvedValueOnce(null);

      await expect(service.addMessage('bad-id', 'user', 'Hi')).rejects.toThrow(
        'Conversation bad-id not found',
      );
    });
  });

  describe('endConversation', () => {
    it('should end a conversation and set status', async () => {
      await service.endConversation('1');

      expect(mockConversationRepository.findOne).toHaveBeenCalled();
      expect(mockConversationRepository.save).toHaveBeenCalled();

      const saveCall = mockConversationRepository.save.mock.calls[0][0];
      expect(saveCall.status).toBe('ended');
      expect(saveCall.endedAt).toBeInstanceOf(Date);
    });

    it('should calculate conversation duration', async () => {
      const startTime = new Date('2024-01-01T10:00:00');
      const mockConvWithStartTime = {
        ...mockConversation,
        startedAt: startTime,
      };
      mockConversationRepository.findOne.mockResolvedValueOnce(
        mockConvWithStartTime,
      );

      await service.endConversation('1');

      const saveCall = mockConversationRepository.save.mock.calls[0][0];
      expect(saveCall.duration).toBeDefined();
      expect(typeof saveCall.duration).toBe('number');
    });
  });

  describe('updateTranscript', () => {
    it('should update conversation transcript', async () => {
      const transcript = 'This is a test transcript';

      await service.updateTranscript('1', transcript);

      expect(mockConversationRepository.findOne).toHaveBeenCalled();
      expect(mockConversationRepository.save).toHaveBeenCalled();

      const saveCall = mockConversationRepository.save.mock.calls[0][0];
      expect(saveCall.transcript).toBe(transcript);
    });

    it('should add exercise recommendations if provided', async () => {
      const transcript = 'Workout session';
      const exercises = [{ name: 'Pushups', reps: 10 }];

      await service.updateTranscript('1', transcript, exercises);

      const saveCall = mockConversationRepository.save.mock.calls[0][0];
      expect(saveCall.exerciseRecommendations).toBeDefined();
      const parsedExercises = JSON.parse(saveCall.exerciseRecommendations);
      expect(parsedExercises[0].name).toBe('Pushups');
    });

    it('should not add exercise recommendations if not provided', async () => {
      const transcript = 'Workout session';

      await service.updateTranscript('1', transcript);

      const saveCall = mockConversationRepository.save.mock.calls[0][0];
      expect(saveCall.exerciseRecommendations).toBeUndefined();
    });
  });
});
