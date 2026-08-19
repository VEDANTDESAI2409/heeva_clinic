import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AnalyticsService } from './analytics.service';
import { ActivityLogService } from './activity-log.service';

@Module({
  controllers: [AdminController],
  providers: [AnalyticsService, ActivityLogService],
  exports: [ActivityLogService, AnalyticsService],
})
export class AdminModule {}
