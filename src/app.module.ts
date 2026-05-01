import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './modules/health/health.module';
import { VapiModule } from './modules/vapi/vapi.module';
import { ChatModule } from './modules/chat/chat.module';
import { WorkoutModule } from './modules/workout/workout.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'gym-buddy.db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    HealthModule,
    VapiModule,
    ChatModule,
    WorkoutModule,
    UserModule,
  ],
})
export class AppModule {}
