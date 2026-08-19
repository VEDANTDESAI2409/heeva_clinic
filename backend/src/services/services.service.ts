import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreateServiceDto, UpdateServiceDto } from './services.dto';

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const withFeatures = <T extends { features: string }>(item: T) => ({
  ...item,
  features: JSON.parse(item.features || '[]'),
});

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAllPublic() {
    const items = await this.prisma.service.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
    return items.map(withFeatures);
  }

  async findBySlugPublic(slug: string) {
    const s = await this.prisma.service.findFirst({ where: { slug, isActive: true } });
    if (!s) throw new NotFoundException('Service not found');
    return withFeatures(s);
  }

  async findAllAdmin(page = 1, limit = 50) {
    const [items, total] = await Promise.all([
      this.prisma.service.findMany({ orderBy: { sortOrder: 'asc' }, skip: (page - 1) * limit, take: limit }),
      this.prisma.service.count(),
    ]);
    return { items: items.map(withFeatures), total, page, limit, pages: Math.ceil(total / limit) };
  }

  async create(dto: CreateServiceDto, actor: string) {
    const s = await this.prisma.service.create({
      data: { ...dto, slug: dto.slug || slugify(dto.name), icon: dto.icon || 'Stethoscope', features: dto.features || '[]' },
    });
    await this.log.record(actor, 'CREATE', 'Service', s.id, { name: s.name });
    return withFeatures(s);
  }

  async update(id: string, dto: UpdateServiceDto, actor: string) {
    const existing = await this.prisma.service.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Service not found');
    const s = await this.prisma.service.update({ where: { id }, data: dto });
    await this.log.record(actor, 'UPDATE', 'Service', id, { changes: dto });
    return withFeatures(s);
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.service.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Service not found');
    await this.prisma.service.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Service', id, { name: existing.name });
    return { message: 'Service deleted' };
  }
}
