import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe, Logger } from '@nestjs/common';
import { join } from 'path';
import { mkdirSync } from 'fs';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const logger = new Logger('Bootstrap');

  // ── Persistent upload storage ─────────────────────────────────────────
  // Images uploaded via Admin → Gallery are stored here and served at
  // /uploads/* (outside /api/v1 prefix). The DB stores the relative path.
  const uploadsDir = join(process.cwd(), 'uploads', 'gallery');
  mkdirSync(uploadsDir, { recursive: true });
  app.useStaticAssets(join(process.cwd(), 'uploads'), { prefix: '/uploads/' });

  // Security headers — CORP disabled because the frontend (different origin)
  // must be able to load public /uploads/ images served by this API.
  app.use(helmet({ crossOriginResourcePolicy: false }));

  // CORS — allow the Next.js frontend + admin
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  app.enableCors({
    origin: [frontendUrl, 'http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
  });

  // Global prefix: /api/v1
  app.setGlobalPrefix('api/v1');

  // Global validation — every DTO is validated on every request
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // Swagger docs → http://localhost:3001/api/docs
  const config = new DocumentBuilder()
    .setTitle('HEEVA Clinic API')
    .setDescription('REST API for HEEVA Clinic website, booking system & admin dashboard (Volume 8)')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);
  logger.log(`🚀 HEEVA Clinic API running on http://localhost:${port}/api/v1`);
  logger.log(`📚 Swagger docs on http://localhost:${port}/api/docs`);
}
bootstrap();
