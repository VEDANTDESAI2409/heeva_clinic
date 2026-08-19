import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { BlogsService } from './blogs.service';
import { CreateBlogDto, UpdateBlogDto } from './blogs.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Blogs')
@Controller('blogs')
export class BlogsController {
  constructor(private service: BlogsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'List published posts (public)' })
  findAllPublic(@Query('page') page?: number, @Query('limit') limit?: number) {
    return this.service.findAllPublic(page ? Number(page) : 1, limit ? Number(limit) : 9);
  }

  @Public()
  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.service.findBySlugPublic(slug);
  }

  @Get('admin/all')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findAllAdmin(@Query('page') page?: number, @Query('limit') limit?: number, @Query('q') q?: string) {
    return this.service.findAllAdmin(page ? Number(page) : 1, limit ? Number(limit) : 20, q);
  }

  @Post()
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  create(@Body() dto: CreateBlogDto, @CurrentUser('email') actor: string) {
    return this.service.create(dto, actor);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  update(@Param('id') id: string, @Body() dto: UpdateBlogDto, @CurrentUser('email') actor: string) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @Roles('ADMIN')
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
