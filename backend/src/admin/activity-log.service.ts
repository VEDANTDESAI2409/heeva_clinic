import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityLogService {
  constructor(private prisma: PrismaService) {}

  /** Records an admin action for the audit trail (Volume 7 — Activity Logs) */
  async record(
    actor: string,
    action: string,
    entity: string,
    entityId?: string | null,
    details?: Record<string, unknown>,
    ip?: string,
  ) {
    try {
      await this.prisma.activityLog.create({
        data: {
          actor,
          action,
          entity,
          entityId,
          details: JSON.stringify(details || {}),
          ip,
        },
      });
    } catch (e) {
      // Never let logging break the main flow
      console.error('Activity log failed:', e);
    }
  }

  async list(page = 1, limit = 20, entity?: string) {
    const where = entity ? { entity } : {};
    const [items, total] = await Promise.all([
      this.prisma.activityLog.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.activityLog.count({ where }),
    ]);
    return { items, total, page, limit, pages: Math.ceil(total / limit) };
  }
}
