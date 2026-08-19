import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreateFaqDto, UpdateFaqDto } from './faqs.dto';

@Injectable()
export class FaqsService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAllPublic() {
    return this.prisma.faq.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
  }

  async findAllAdmin() {
    return this.prisma.faq.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  async create(dto: CreateFaqDto, actor: string) {
    const f = await this.prisma.faq.create({ data: dto });
    await this.log.record(actor, 'CREATE', 'Faq', f.id, { question: f.question });
    return f;
  }

  async update(id: string, dto: UpdateFaqDto, actor: string) {
    const existing = await this.prisma.faq.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('FAQ not found');
    const f = await this.prisma.faq.update({ where: { id }, data: dto });
    await this.log.record(actor, 'UPDATE', 'Faq', id, { changes: dto });
    return f;
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.faq.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('FAQ not found');
    await this.prisma.faq.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Faq', id);
    return { message: 'FAQ deleted' };
  }
}
