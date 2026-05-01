import { Test, TestingModule } from '@nestjs/testing';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { Conversation } from '../../entities/conversation.entity';

describe('ChatController', () => {
  let controller: ChatController;
  let mockChatService: any;

  const mockConversation: Conversation = {
    id: '1',
    userId: 'user-1',
    messages: JSON.stringify([]),
    status: 'active',
    startedAt: new Date(),
    endedAt: null,
    duration: null,
    transcript: null,
    exerciseRecommendations: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockChatService = {
      createConversation: jest.fn().mockResolvedValue(mockConversation),
      getConversationHistory: jest.fn().mockResolvedValue([mockConversation]),
      getConversationById: jest.fn().mockResolvedValue(mockConversation),
      addMessage: jest.fn().mockResolvedValue(mockConversation),
      endConversation: jest.fn().mockResolvedValue(mockConversation),
      updateTranscript: jest.fn().mockResolvedValue(mockConversation),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChatController],
      providers: [
        {
          provide: ChatService,
          useValue: mockChatService,
        },
      ],
    }).compile();

    controller = module.get<ChatController>(ChatController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createConversation', () => {
    it('should create a new conversation', async () => {
      const result = await controller.createConversation('user-1');

      expect(mockChatService.createConversation).toHaveBeenCalledWith('user-1');
      expect(result).toEqual(mockConversation);
    });

    it('should call service with correct userId', async () => {
      await controller.createConversation('user-123');

      expect(mockChatService.createConversation).toHaveBeenCalledWith(
        'user-123',
      );
      expect(mockChatService.createConversation).toHaveBeenCalledTimes(1);
    });
  });

  describe('getHistory', () => {
    it('should return conversation history', async () => {
      const result = await controller.getHistory('user-1');

      expect(mockChatService.getConversationHistory).toHaveBeenCalledWith(
        'user-1',
      );
      expect(result).toEqual([mockConversation]);
      expect(Array.isArray(result)).toBe(true);
    });

    it('should handle multiple conversations', async () => {
      const mockConversations = [mockConversation, mockConversation];
      mockChatService.getConversationHistory.mockResolvedValueOnce(
        mockConversations,
      );

      const result = await controller.getHistory('user-1');

      expect(result.length).toBe(2);
    });
  });

  describe('getConversation', () => {
    it('should return a specific conversation', async () => {
      const result = await controller.getConversation('1');

      expect(mockChatService.getConversationById).toHaveBeenCalledWith('1');
      expect(result).toEqual(mockConversation);
    });

    it('should call service with conversation id', async () => {
      await controller.getConversation('conv-123');

      expect(mockChatService.getConversationById).toHaveBeenCalledWith(
        'conv-123',
      );
    });
  });

  describe('addMessage', () => {
    it('should add a message to conversation', async () => {
      const result = await controller.addMessage('1', 'user', 'Hello');

      expect(mockChatService.addMessage).toHaveBeenCalledWith(
        '1',
        'user',
        'Hello',
      );
      expect(result).toEqual(mockConversation);
    });

    it('should pass sender and message correctly', async () => {
      await controller.addMessage('1', 'bot', 'Hi there');

      expect(mockChatService.addMessage).toHaveBeenCalledWith(
        '1',
        'bot',
        'Hi there',
      );
    });
  });

  describe('endConversation', () => {
    it('should end a conversation', async () => {
      const result = await controller.endConversation('1');

      expect(mockChatService.endConversation).toHaveBeenCalledWith('1');
      expect(result).toEqual(mockConversation);
    });

    it('should call service with conversation id', async () => {
      await controller.endConversation('conv-123');

      expect(mockChatService.endConversation).toHaveBeenCalledWith('conv-123');
    });
  });

  describe('updateTranscript', () => {
    it('should update transcript without exercises', async () => {
      const result = await controller.updateTranscript(
        '1',
        'This is a transcript',
      );

      expect(mockChatService.updateTranscript).toHaveBeenCalledWith(
        '1',
        'This is a transcript',
        undefined,
      );
      expect(result).toEqual(mockConversation);
    });

    it('should update transcript with exercises', async () => {
      const exercises = [{ name: 'Pushups' }];

      await controller.updateTranscript('1', 'Transcript', exercises);

      expect(mockChatService.updateTranscript).toHaveBeenCalledWith(
        '1',
        'Transcript',
        exercises,
      );
    });

    it('should handle transcript update with multiple exercises', async () => {
      const exercises = [
        { name: 'Pushups', reps: 10 },
        { name: 'Squats', reps: 15 },
      ];

      await controller.updateTranscript('1', 'Transcript', exercises);

      expect(mockChatService.updateTranscript).toHaveBeenCalledWith(
        '1',
        'Transcript',
        exercises,
      );
    });
  });
});
