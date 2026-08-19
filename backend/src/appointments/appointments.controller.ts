import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto, ListAppointmentsQuery, UpdateAppointmentDto } from './appointments.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Appointments')
@Controller('appointments')
export class AppointmentsController {
  constructor(private service: AppointmentsService) {}

  @Public()
  @Post()
  @ApiOperation({ summary: 'Book an appointment (public)' })
  create(@Body() dto: CreateAppointmentDto, @Req() req: any) {
    return this.service.create(dto, req.headers['x-source'] || 'WEBSITE');
  }

  @Public()
  @Get('ref/:ref')
  @ApiOperation({ summary: 'Lookup a booking by reference (public)' })
  findByRef(@Param('ref') ref: string) {
    return this.service.findByRef(ref);
  }

  @Get()
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  @ApiOperation({ summary: 'List appointments (admin)' })
  findAll(@Query() query: ListAppointmentsQuery) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  @ApiOperation({ summary: 'Update status / schedule (admin)' })
  update(@Param('id') id: string, @Body() dto: UpdateAppointmentDto, @CurrentUser('email') actor: string) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @Roles('ADMIN')
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
