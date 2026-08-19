import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreateTestimonialDto, UpdateTestimonialDto } from './testimonials.dto';

@Injectable()
export class TestimonialsService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAllPublic() {
    return this.prisma.testimonial.findMany({
      where: { isApproved: true },
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
      take: 12,
    });
  }

  async findAllAdmin(page = 1, limit = 20, approved?: string) {
    const where = approved ? { isApproved: approved === 'true' } : {};
    const [items, total] = await Promise.all([
      this.prisma.testimonial.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
      this.prisma.testimonial.count({ where }),
    ]);
    return { items, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async create(dto: CreateTestimonialDto, actor: string) {
    const t = await this.prisma.testimonial.create({ data: dto });
    await this.log.record(actor, 'CREATE', 'Testimonial', t.id, { patient: t.patientName });
    return t;
  }

  async update(id: string, dto: UpdateTestimonialDto, actor: string) {
    const existing = await this.prisma.testimonial.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Testimonial not found');
    const t = await this.prisma.testimonial.update({ where: { id }, data: dto });
    await this.log.record(actor, 'UPDATE', 'Testimonial', id, { changes: dto });
    return t;
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.testimonial.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Testimonial not found');
    await this.prisma.testimonial.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Testimonial', id);
    return { message: 'Testimonial deleted' };
  }
}
