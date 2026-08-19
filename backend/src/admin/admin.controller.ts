import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { ActivityLogService } from './activity-log.service';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Admin')
@ApiBearerAuth()
@Controller('admin')
export class AdminController {
  constructor(
    private analytics: AnalyticsService,
    private logs: ActivityLogService,
  ) {}

  @Get('dashboard/summary')
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  @ApiOperation({ summary: 'Dashboard summary cards' })
  summary() {
    return this.analytics.summary();
  }

  @Get('dashboard/appointments-by-status')
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  appointmentsByStatus() {
    return this.analytics.appointmentsByStatus();
  }

  @Get('dashboard/appointments-per-day')
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  appointmentsPerDay(@Query('days') days?: number) {
    return this.analytics.appointmentsPerDay(days ? Number(days) : 14);
  }

  @Get('dashboard/messages-per-month')
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  messagesPerMonth(@Query('months') months?: number) {
    return this.analytics.messagesPerMonth(months ? Number(months) : 6);
  }

  @Get('dashboard/popular-services')
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  popularServices() {
    return this.analytics.popularServices();
  }

  @Get('activity-logs')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Audit trail (ADMIN only)' })
  logsList(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('entity') entity?: string,
  ) {
    return this.logs.list(page ? Number(page) : 1, limit ? Number(limit) : 20, entity);
  }
}
