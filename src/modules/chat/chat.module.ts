import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Conversation } from '../../entities/conversation.entity';
import { User } from '../../entities/user.entity';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { VapiModule } from '../vapi/vapi.module';

@Module({
  imports: [TypeOrmModule.forFeature([Conversation, User]), VapiModule],
  providers: [ChatService],
  controllers: [ChatController],
})
export class ChatModule {}
