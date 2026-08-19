import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreateDoctorDto, UpdateDoctorDto } from './doctors.dto';

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

@Injectable()
export class DoctorsService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAllPublic() {
    return this.prisma.doctor.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
  }

  async findBySlugPublic(slug: string) {
    const d = await this.prisma.doctor.findFirst({ where: { slug, isActive: true } });
    if (!d) throw new NotFoundException('Doctor not found');
    return d;
  }

  async findAllAdmin() {
    return this.prisma.doctor.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  async create(dto: CreateDoctorDto, actor: string) {
    const d = await this.prisma.doctor.create({
      data: { ...dto, slug: dto.slug || slugify(dto.name), education: dto.education || '[]' },
    });
    await this.log.record(actor, 'CREATE', 'Doctor', d.id, { name: d.name });
    return d;
  }

  async update(id: string, dto: UpdateDoctorDto, actor: string) {
    const existing = await this.prisma.doctor.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Doctor not found');
    const d = await this.prisma.doctor.update({ where: { id }, data: dto });
    await this.log.record(actor, 'UPDATE', 'Doctor', id, { changes: dto });
    return d;
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.doctor.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Doctor not found');
    await this.prisma.doctor.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Doctor', id, { name: existing.name });
    return { message: 'Doctor deleted' };
  }
}
