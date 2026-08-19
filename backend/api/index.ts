/* ============================================================================
 * HEEVA Clinic — Vercel Serverless Entry (OPTION B deployment)
 * ----------------------------------------------------------------------------
 * Lets you deploy the NestJS backend on Vercel (api function).
 * NOTE: requires PostgreSQL (Neon/Supabase) — SQLite won't persist on
 * Vercel's serverless filesystem. See docs/volume-11-deployment.md.
 * ========================================================================== */
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { ValidationPipe, Logger } from '@nestjs/common';
import helmet from 'helmet';
import express from 'express';
import type { Request, Response } from 'express';
import { AppModule } from '../src/app.module';

let cachedApp: any = null;

export default async function handler(req: Request, res: Response) {
  if (!cachedApp) {
    const app = await NestFactory.create(
      AppModule,
      new ExpressAdapter(express()),
      { logger: ['error', 'warn', 'log'] },
    );

    // Same bootstrap as src/main.ts (minus Swagger — use /api/docs locally)
    app.use(helmet());
    app.enableCors({ origin: true, credentials: true });
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      }),
    );

    await app.init();
    cachedApp = app;
    Logger.log('HEEVA API initialized (Vercel serverless)', 'Bootstrap');
  }

  cachedApp.getHttpAdapter().getInstance()(req, res);
}
