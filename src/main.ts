import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors();

  // Swagger Setup
  const config = new DocumentBuilder()
    .setTitle('FitAI API')
    .setDescription('FitAI — AI-Powered Personal Fitness Assistant')
    .setVersion('1.0.0')
    .addTag('health', 'Health check endpoints')
    .addTag('chat', 'Chat and conversation endpoints')
    .addTag('workout', 'Workout and exercise management')
    .addTag('user', 'User profile and preferences')
    .addTag('vapi', 'VAPI webhook and integration')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`🤖 FitAI Server running on http://localhost:${PORT}`);
  console.log(`📚 API Docs: http://localhost:${PORT}/api/docs`);
}

bootstrap();
