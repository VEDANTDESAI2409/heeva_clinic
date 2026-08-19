import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PatientsService } from './patients.service';
import { CreatePatientDto, UpdatePatientDto } from './patients.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Patients')
@ApiBearerAuth()
@Controller('patients')
export class PatientsController {
  constructor(private service: PatientsService) {}

  @Get()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findAll(@Query('page') page?: number, @Query('limit') limit?: number, @Query('q') q?: string) {
    return this.service.findAll(page ? Number(page) : 1, limit ? Number(limit) : 20, q);
  }

  @Get(':id')
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'EDITOR')
  create(@Body() dto: CreatePatientDto, @CurrentUser('email') actor: string) {
    return this.service.create(dto, actor);
  }

  @Patch(':id')
  @Roles('ADMIN', 'EDITOR')
  update(@Param('id') id: string, @Body() dto: UpdatePatientDto, @CurrentUser('email') actor: string) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
