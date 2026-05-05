import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VapiService } from './vapi.service';
import { VapiController } from './vapi.controller';
import { User } from '../../entities/user.entity';

@Module({
  imports: [HttpModule, TypeOrmModule.forFeature([User])],
  providers: [VapiService],
  controllers: [VapiController],
  exports: [VapiService],
})
export class VapiModule {}
