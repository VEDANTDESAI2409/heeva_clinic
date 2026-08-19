import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  /** Dashboard summary cards (Volume 7 — Dashboard) */
  async summary() {
    const today = new Date().toISOString().slice(0, 10);

    const [
      totalAppointments,
      pendingAppointments,
      todayAppointments,
      totalPatients,
      totalMessages,
      unreadMessages,
      totalBlogs,
      totalTestimonials,
    ] = await Promise.all([
      this.prisma.appointment.count(),
      this.prisma.appointment.count({ where: { status: 'PENDING' } }),
      this.prisma.appointment.count({ where: { date: today } }),
      this.prisma.patient.count(),
      this.prisma.contactMessage.count(),
      this.prisma.contactMessage.count({ where: { isRead: false } }),
      this.prisma.blogPost.count({ where: { published: true } }),
      this.prisma.testimonial.count({ where: { isApproved: false } }),
    ]);

    return {
      totalAppointments,
      pendingAppointments,
      todayAppointments,
      totalPatients,
      totalMessages,
      unreadMessages,
      totalBlogs,
      pendingTestimonials: totalTestimonials,
    };
  }

  /** Appointments grouped by status (donut chart) */
  async appointmentsByStatus() {
    const rows = await this.prisma.appointment.groupBy({
      by: ['status'],
      _count: { _all: true },
    });
    return rows.map((r) => ({ status: r.status, count: r._count._all }));
  }

  /** Appointments per day for last N days (line chart) */
  async appointmentsPerDay(days = 14) {
    const start = new Date();
    start.setDate(start.getDate() - (days - 1));
    const startStr = start.toISOString().slice(0, 10);

    const rows = await this.prisma.appointment.groupBy({
      by: ['date'],
      where: { date: { gte: startStr } },
      _count: { _all: true },
    });
    const byDate: Record<string, number> = {};
    for (const r of rows) byDate[r.date] = r._count._all;

    const out: { date: string; count: number }[] = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      out.push({ date: key, count: byDate[key] || 0 });
    }
    return out;
  }

  /** Messages per month (bar chart) */
  async messagesPerMonth(months = 6) {
    const rows = await this.prisma.contactMessage.findMany({
      select: { createdAt: true },
      orderBy: { createdAt: 'asc' },
    });
    const byMonth: Record<string, number> = {};
    for (const r of rows) {
      const key = r.createdAt.toISOString().slice(0, 7);
      byMonth[key] = (byMonth[key] || 0) + 1;
    }
    const keys = Object.keys(byMonth).slice(-months);
    return keys.map((k) => ({ month: k, count: byMonth[k] }));
  }

  /** Popular services by appointment count */
  async popularServices() {
    const rows = await this.prisma.appointment.groupBy({
      by: ['serviceName'],
      _count: { _all: true },
      orderBy: { _count: { serviceName: 'desc' } },
      take: 5,
    });
    return rows.map((r) => ({ service: r.serviceName || 'General', count: r._count._all }));
  }
}
