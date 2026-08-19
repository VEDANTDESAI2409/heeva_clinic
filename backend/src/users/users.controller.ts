import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { AuthService } from '../auth/auth.service';
import { CreateUserDto } from '../auth/auth.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(
    private service: UsersService,
    private auth: AuthService,
  ) {}

  @Get()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'List admin users (ADMIN only)' })
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Create a new admin user (ADMIN only)' })
  create(@Body() dto: CreateUserDto, @CurrentUser('email') actor: string) {
    return this.auth.createUser(dto, actor);
  }

  @Patch(':id')
  @Roles('ADMIN')
  update(
    @Param('id') id: string,
    @Body() dto: { name?: string; role?: string; isActive?: boolean; password?: string },
    @CurrentUser('email') actor: string,
  ) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Delete an admin user (ADMIN only)' })
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
