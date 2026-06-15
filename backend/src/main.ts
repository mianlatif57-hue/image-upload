import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow the Next.js frontend (port 3000) to make requests to this server
  app.enableCors({ origin: 'http://localhost:3000' });

  // Start on port 3001
  await app.listen(3001);
  console.log('✅ Backend running on http://localhost:3001');
}
bootstrap();