import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { UpsertSettingDto } from './settings.dto';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  /** Public: grouped site settings (safe — no secrets) */
  async findPublic() {
    const rows = await this.prisma.setting.findMany();
    const out: Record<string, unknown> = {};
    for (const r of rows) {
      try { out[r.key] = JSON.parse(r.value); } catch { out[r.key] = r.value; }
    }
    return out;
  }

  /** Public: single key */
  async getByKey(key: string) {
    const r = await this.prisma.setting.findUnique({ where: { key } });
    if (!r) throw new NotFoundException('Setting not found');
    try { return JSON.parse(r.value); } catch { return r.value; }
  }

  /** Admin: all settings grouped */
  async findAllAdmin() {
    const rows = await this.prisma.setting.findMany({ orderBy: { group: 'asc' } });
    const groups: Record<string, any[]> = {};
    for (const r of rows) {
      let value: unknown = r.value;
      try { value = JSON.parse(r.value); } catch { /* keep string */ }
      (groups[r.group] ||= []).push({ ...r, value });
    }
    return groups;
  }

  async upsert(dto: UpsertSettingDto, actor: string) {
    const s = await this.prisma.setting.upsert({
      where: { key: dto.key },
      update: { value: dto.value, group: dto.group || 'SITE', label: dto.label },
      create: { key: dto.key, value: dto.value, group: dto.group || 'SITE', label: dto.label },
    });
    await this.log.record(actor, 'UPDATE', 'Setting', s.id, { key: s.key });
    return s;
  }
}
