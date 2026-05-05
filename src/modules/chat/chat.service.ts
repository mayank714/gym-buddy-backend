import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conversation } from '../../entities/conversation.entity';
import { VapiService } from '../vapi/vapi.service';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    @InjectRepository(Conversation)
    private conversationRepository: Repository<Conversation>,
    private vapiService: VapiService,
  ) {}

  async createConversation(userId: string): Promise<Conversation> {
    this.logger.log(
      `[CREATE_CONVERSATION] Creating conversation for user: ${userId}`,
    );
    const conversation = this.conversationRepository.create({
      userId,
      messages: JSON.stringify([]),
      status: 'active',
      startedAt: new Date(),
    });

    const saved = await this.conversationRepository.save(conversation);
    this.logger.log(`[CREATE_CONVERSATION] Conversation created: ${saved.id}`);
    return saved;
  }

  async getConversationHistory(userId: string): Promise<Conversation[]> {
    this.logger.log(
      `[GET_CONVERSATION_HISTORY] Fetching history for user: ${userId}`,
    );
    const conversations = await this.conversationRepository.find({
      where: { userId },
      order: { startedAt: 'DESC' },
    });
    this.logger.log(
      `[GET_CONVERSATION_HISTORY] Retrieved ${conversations.length} conversations`,
    );
    return conversations;
  }

  async getConversationById(
    conversationId: string,
  ): Promise<Conversation | null> {
    this.logger.log(
      `[GET_CONVERSATION_BY_ID] Searching for conversation: ${conversationId}`,
    );
    const conversation = await this.conversationRepository.findOne({
      where: { id: conversationId },
    });
    if (!conversation) {
      this.logger.warn(
        `[GET_CONVERSATION_BY_ID] Conversation not found: ${conversationId}`,
      );
    } else {
      this.logger.log(
        `[GET_CONVERSATION_BY_ID] Conversation found: ${conversation.id}`,
      );
    }
    return conversation;
  }

  async addMessage(
    conversationId: string,
    sender: string,
    message: string,
  ): Promise<Conversation> {
    this.logger.log(
      `[ADD_MESSAGE] Adding message from ${sender} to conversation: ${conversationId}`,
    );
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      this.logger.error(
        `[ADD_MESSAGE] Conversation not found: ${conversationId}`,
      );
      throw new Error(`Conversation ${conversationId} not found`);
    }

    const messages = JSON.parse(conversation.messages || '[]');

    messages.push({
      sender,
      message,
      timestamp: new Date(),
    });

    conversation.messages = JSON.stringify(messages);
    const saved = await this.conversationRepository.save(conversation);
    this.logger.log(
      `[ADD_MESSAGE] Message added successfully to: ${conversationId}`,
    );
    return saved;
  }

  async endConversation(conversationId: string): Promise<Conversation> {
    this.logger.log(
      `[END_CONVERSATION] Ending conversation: ${conversationId}`,
    );
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      this.logger.error(
        `[END_CONVERSATION] Conversation not found: ${conversationId}`,
      );
      throw new Error(`Conversation ${conversationId} not found`);
    }

    conversation.status = 'ended';
    conversation.endedAt = new Date();

    if (conversation.startedAt) {
      const duration = Math.floor(
        (conversation.endedAt.getTime() - conversation.startedAt.getTime()) /
          1000,
      );
      conversation.duration = duration;
      this.logger.log(`[END_CONVERSATION] Duration: ${duration} seconds`);
    }

    const saved = await this.conversationRepository.save(conversation);
    this.logger.log(`[END_CONVERSATION] Conversation ended: ${saved.id}`);
    return saved;
  }

  async updateTranscript(
    conversationId: string,
    transcript: string,
    exercises?: any[],
  ): Promise<Conversation> {
    this.logger.log(
      `[UPDATE_TRANSCRIPT] Updating transcript for: ${conversationId}`,
    );
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      this.logger.error(
        `[UPDATE_TRANSCRIPT] Conversation not found: ${conversationId}`,
      );
      throw new Error(`Conversation ${conversationId} not found`);
    }

    conversation.transcript = transcript;

    if (exercises) {
      conversation.exerciseRecommendations = JSON.stringify(exercises);
      this.logger.log(
        `[UPDATE_TRANSCRIPT] Added ${exercises.length} exercises`,
      );
    }

    const saved = await this.conversationRepository.save(conversation);
    this.logger.log(`[UPDATE_TRANSCRIPT] Transcript updated: ${saved.id}`);
    return saved;
  }
}
