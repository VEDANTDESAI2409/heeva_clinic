import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SettingsService } from './settings.service';
import { UpsertSettingDto } from './settings.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Settings')
@Controller('settings')
export class SettingsController {
  constructor(private service: SettingsService) {}

  @Public()
  @Get('public')
  @ApiOperation({ summary: 'All public site settings' })
  findPublic() {
    return this.service.findPublic();
  }

  @Public()
  @Get('public/:key')
  getByKey(@Param('key') key: string) {
    return this.service.getByKey(key);
  }

  @Get('admin/all')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findAllAdmin() {
    return this.service.findAllAdmin();
  }

  @Put()
  @ApiBearerAuth()
  @Roles('ADMIN')
  upsert(@Body() dto: UpsertSettingDto, @CurrentUser('email') actor: string) {
    return this.service.upsert(dto, actor);
  }
}
