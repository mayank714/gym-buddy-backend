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
    const conversation = this.conversationRepository.create({
      userId,
      messages: JSON.stringify([]),
      status: 'active',
      startedAt: new Date(),
    });

    return this.conversationRepository.save(conversation);
  }

  async getConversationHistory(userId: string): Promise<Conversation[]> {
    return this.conversationRepository.find({
      where: { userId },
      order: { startedAt: 'DESC' },
    });
  }

  async getConversationById(
    conversationId: string,
  ): Promise<Conversation | null> {
    return this.conversationRepository.findOne({
      where: { id: conversationId },
    });
  }

  async addMessage(
    conversationId: string,
    sender: string,
    message: string,
  ): Promise<Conversation> {
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      throw new Error(`Conversation ${conversationId} not found`);
    }

    const messages = JSON.parse(conversation.messages || '[]');

    messages.push({
      sender,
      message,
      timestamp: new Date(),
    });

    conversation.messages = JSON.stringify(messages);
    return this.conversationRepository.save(conversation);
  }

  async endConversation(conversationId: string): Promise<Conversation> {
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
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
    }

    return this.conversationRepository.save(conversation);
  }

  async updateTranscript(
    conversationId: string,
    transcript: string,
    exercises?: any[],
  ): Promise<Conversation> {
    const conversation = await this.getConversationById(conversationId);
    if (!conversation) {
      throw new Error(`Conversation ${conversationId} not found`);
    }

    conversation.transcript = transcript;

    if (exercises) {
      conversation.exerciseRecommendations = JSON.stringify(exercises);
    }

    return this.conversationRepository.save(conversation);
  }
}
