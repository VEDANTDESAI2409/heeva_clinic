import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SheetsService } from './sheets.service';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Google Sheets')
@ApiBearerAuth()
@Controller('admin/sheets')
export class SheetsController {
  constructor(private service: SheetsService) {}

  @Get('status')
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  @ApiOperation({ summary: 'Sheets connection status' })
  status() {
    return {
      enabled: this.service.isEnabled(),
      spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID || null,
    };
  }

  @Post('test')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Test connection (adds a TEST row)' })
  test() {
    return this.service.testConnection();
  }

  @Post('sync')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Full sync — all appointments to sheet' })
  sync() {
    return this.service.syncAll();
  }
}
