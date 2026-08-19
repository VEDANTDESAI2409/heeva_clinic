import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { CreateMessageDto, UpdateMessageDto } from './messages.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Messages')
@Controller('messages')
export class MessagesController {
  constructor(private service: MessagesService) {}

  @Public()
  @Post()
  @ApiOperation({ summary: 'Contact form (public)' })
  create(@Body() dto: CreateMessageDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findAll(@Query('page') page?: number, @Query('limit') limit?: number, @Query('status') status?: string) {
    return this.service.findAll(page ? Number(page) : 1, limit ? Number(limit) : 20, status);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  update(@Param('id') id: string, @Body() dto: UpdateMessageDto, @CurrentUser('email') actor: string) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @Roles('ADMIN')
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
