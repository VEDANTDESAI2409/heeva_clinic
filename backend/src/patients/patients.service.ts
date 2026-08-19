import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreatePatientDto, UpdatePatientDto } from './patients.dto';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAll(page = 1, limit = 20, q?: string) {
    const where = q
      ? {
          OR: [
            { firstName: { contains: q } },
            { lastName: { contains: q } },
            { phone: { contains: q } },
            { email: { contains: q } },
          ],
        }
      : {};
    const [items, total] = await Promise.all([
      this.prisma.patient.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: { _count: { select: { appointments: true } } },
      }),
      this.prisma.patient.count({ where }),
    ]);
    return { items, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const p = await this.prisma.patient.findUnique({
      where: { id },
      include: { appointments: { orderBy: { date: 'desc' }, take: 10 } },
    });
    if (!p) throw new NotFoundException('Patient not found');
    return p;
  }

  async create(dto: CreatePatientDto, actor: string) {
    const p = await this.prisma.patient.create({ data: dto });
    await this.log.record(actor, 'CREATE', 'Patient', p.id, { name: `${p.firstName} ${p.lastName}` });
    return p;
  }

  async update(id: string, dto: UpdatePatientDto, actor: string) {
    await this.findOne(id);
    const p = await this.prisma.patient.update({ where: { id }, data: dto });
    await this.log.record(actor, 'UPDATE', 'Patient', id, { changes: dto });
    return p;
  }

  async remove(id: string, actor: string) {
    await this.findOne(id);
    await this.prisma.patient.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Patient', id);
    return { message: 'Patient deleted' };
  }
}
