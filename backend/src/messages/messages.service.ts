import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EmailService } from '../email/email.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreateMessageDto, UpdateMessageDto } from './messages.dto';

@Injectable()
export class MessagesService {
  constructor(
    private prisma: PrismaService,
    private email: EmailService,
    private log: ActivityLogService,
  ) {}

  /** Public contact form → save + notify clinic (Volume 9: Contact Email) */
  async create(dto: CreateMessageDto) {
    const msg = await this.prisma.contactMessage.create({ data: dto });
    // Non-blocking — the form response must not wait for SMTP
    void this.email.send({
      to: process.env.CLINIC_EMAIL || 'hello@heevaclinic.in',
      subject: `📩 New Contact Message — ${dto.subject}`,
      html: `
        <div style="font-family:Arial,sans-serif;padding:24px;background:#F5F9FA;">
          <div style="max-width:560px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
            <div style="background:#002966;padding:20px 32px;text-align:center;">
              <img src="data:image/png;base64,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" alt="HEEVA Clinic" width="52" height="52" style="width:52px;height:52px;border-radius:12px;background:#ffffff;padding:4px;margin-bottom:8px;" />
              <div style="color:#fff;font-weight:bold;font-size:18px;">HEEVA Clinic — New Contact Message</div>
            </div>
            <div style="padding:32px;">
              <p><strong>From:</strong> ${dto.name} (${dto.email})${dto.phone ? ' · ' + dto.phone : ''}</p>
              <p><strong>Subject:</strong> ${dto.subject}</p>
              <p style="background:#F2FBFA;padding:16px;border-radius:8px;">${dto.message}</p>
              <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/admin/messages" style="background:#002966;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;">Open in Admin →</a>
            </div>
          </div>
        </div>`,
    }).catch((e) => console.error('[Email] contact notification failed (message saved):', e?.message || e));
    await this.log.record('SYSTEM', 'CREATE', 'Message', msg.id, { from: dto.email });
    return { message: 'Thank you! Your message has been sent. We will get back to you shortly.' };
  }

  async findAll(page = 1, limit = 20, status?: string) {
    const where = status ? { status } : {};
    const [items, total] = await Promise.all([
      this.prisma.contactMessage.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
      this.prisma.contactMessage.count({ where }),
    ]);
    return { items, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async update(id: string, dto: UpdateMessageDto, actor: string) {
    const existing = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Message not found');
    const m = await this.prisma.contactMessage.update({ where: { id }, data: dto });
    await this.log.record(actor, 'UPDATE', 'Message', id, { changes: dto });
    return m;
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Message not found');
    await this.prisma.contactMessage.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Message', id);
    return { message: 'Message deleted' };
  }
}
