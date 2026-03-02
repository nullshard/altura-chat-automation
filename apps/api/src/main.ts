import './env-loader';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  const corsOrigins = process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',').map((o) => o.trim())
    : ['https://2fae-103-72-212-133.ngrok-free.app', 'http://localhost:3001'];
  const allowAllOrigins = corsOrigins.length === 1 && corsOrigins[0] === '*';
  app.enableCors({
    origin: (origin, callback) => {
      console.log('Incoming request from origin:', origin); // This will show you exactly what to whitelist
      callback(null, true);
    },
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe());
  app.setGlobalPrefix('api/v1');

  const config = new DocumentBuilder()
    .setTitle('Altura Chat Automations API')
    .setDescription('API for Altura Chat Automations')
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' },
      'access_token'
    )
    .addCookieAuth('access_token')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  console.log(`API running at http://localhost:${port}`);
  console.log(`Swagger docs at http://localhost:${port}/api/docs`);
  console.log('DATABASE_URL loaded:', !!process.env.DATABASE_URL);
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  console.log('Supabase Auth configured:', !!(supabaseUrl && supabaseServiceKey));
  if (!supabaseUrl || !supabaseServiceKey) {
    console.warn(
      'Supabase signup/login will fail until you set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local'
    );
  }
}
bootstrap();
