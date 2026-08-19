import { Module } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { AppointmentsController } from './appointments.controller';
import { AdminModule } from '../admin/admin.module';
import { SheetsModule } from '../sheets/sheets.module';

@Module({
  imports: [AdminModule, SheetsModule],
  providers: [AppointmentsService],
  controllers: [AppointmentsController],
})
export class AppointmentsModule {}
