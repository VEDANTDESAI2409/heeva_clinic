import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { CreateServiceDto, UpdateServiceDto } from './services.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
  constructor(private service: ServicesService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'List active services (public)' })
  findAllPublic() {
    return this.service.findAllPublic();
  }

  @Public()
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get service by slug (public)' })
  findBySlug(@Param('slug') slug: string) {
    return this.service.findBySlugPublic(slug);
  }

  @Get('admin/all')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findAllAdmin(@Query('page') page?: number, @Query('limit') limit?: number) {
    return this.service.findAllAdmin(page ? Number(page) : 1, limit ? Number(limit) : 50);
  }

  @Post()
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  create(@Body() dto: CreateServiceDto, @CurrentUser('email') actor: string) {
    return this.service.create(dto, actor);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  update(@Param('id') id: string, @Body() dto: UpdateServiceDto, @CurrentUser('email') actor: string) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @Roles('ADMIN')
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
