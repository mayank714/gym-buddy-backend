import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Conversation } from '../../entities/conversation.entity';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { VapiModule } from '../vapi/vapi.module';
import { UserModule } from '../user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Conversation]), VapiModule, UserModule],
  providers: [ChatService],
  controllers: [ChatController],
})
export class ChatModule {}
