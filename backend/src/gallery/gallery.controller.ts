import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GalleryService } from './gallery.service';
import { CreateGalleryDto, UpdateGalleryDto } from './gallery.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Gallery')
@Controller('gallery')
export class GalleryController {
  constructor(private service: GalleryService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Gallery items (public)' })
  findAllPublic() {
    return this.service.findAllPublic();
  }

  @Get('admin/all')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findAllAdmin() {
    return this.service.findAllAdmin();
  }

  @Post()
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  create(@Body() dto: CreateGalleryDto, @CurrentUser('email') actor: string) {
    return this.service.create(dto, actor);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  update(@Param('id') id: string, @Body() dto: UpdateGalleryDto, @CurrentUser('email') actor: string) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @Roles('ADMIN')
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
