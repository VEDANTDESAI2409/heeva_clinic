import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAll() {
    return this.prisma.adminUser.findMany({
      select: { id: true, name: true, email: true, role: true, isActive: true, lastLoginAt: true, createdAt: true },
      orderBy: { createdAt: 'asc' },
    });
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.adminUser.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('User not found');
    await this.prisma.adminUser.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'AdminUser', id, { email: existing.email });
    return { message: 'User deleted' };
  }

  async update(id: string, dto: { name?: string; role?: string; isActive?: boolean; password?: string }, actor: string) {
    const existing = await this.prisma.adminUser.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('User not found');
    const data: any = { name: dto.name, role: dto.role, isActive: dto.isActive };
    if (dto.password) data.passwordHash = await bcrypt.hash(dto.password, 10);
    const u = await this.prisma.adminUser.update({ where: { id }, data });
    await this.log.record(actor, 'UPDATE', 'AdminUser', id, { email: u.email, changes: dto });
    const { passwordHash, ...safe } = u;
    return safe;
  }
}
