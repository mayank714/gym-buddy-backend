import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ChatService } from './chat.service';
import { Conversation } from '../../entities/conversation.entity';
import { VapiService } from '../vapi/vapi.service';

describe('ChatService', () => {
  let service: ChatService;
  let mockConversationRepository: any;
  let mockVapiService: any;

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

    mockVapiService = {
      createAssistant: jest.fn().mockResolvedValue({ id: 'assistant-123' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChatService,
        {
          provide: getRepositoryToken(Conversation),
          useValue: mockConversationRepository,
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
    it('should add a message to conversation', async () => {
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([]),
      };
      mockConversationRepository.findOne.mockResolvedValueOnce(
        mockConvWithMessages,
      );

      const result = await service.addMessage('1', 'user', 'Hello');

      expect(mockConversationRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(mockConversationRepository.save).toHaveBeenCalled();

      const saveCall = mockConversationRepository.save.mock.calls[0][0];
      const messages = JSON.parse(saveCall.messages);
      expect(messages.length).toBe(1);
      expect(messages[0].message).toBe('Hello');
      expect(messages[0].sender).toBe('user');
    });

    it('should preserve existing messages', async () => {
      const existingMessage = {
        sender: 'bot',
        message: 'Hi',
        timestamp: new Date(),
      };
      const mockConvWithMessages = {
        ...mockConversation,
        messages: JSON.stringify([existingMessage]),
      };
      mockConversationRepository.findOne.mockResolvedValueOnce(
        mockConvWithMessages,
      );

      await service.addMessage('1', 'user', 'Hello');

      const saveCall = mockConversationRepository.save.mock.calls[0][0];
      const messages = JSON.parse(saveCall.messages);
      expect(messages.length).toBe(2);
    });
  });

  describe('endConversation', () => {
    it('should end a conversation and set status', async () => {
      const result = await service.endConversation('1');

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
