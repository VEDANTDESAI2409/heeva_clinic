import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EmailService } from '../email/email.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { SheetsService } from '../sheets/sheets.service';
import { CreateAppointmentDto, ListAppointmentsQuery, UpdateAppointmentDto } from './appointments.dto';

/** Human-readable email templates for the appointment flow (Volume 9) */
const layout = (title: string, bodyHtml: string) => `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#F5F9FA;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F9FA;padding:24px 0;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
        <tr>
          <td style="background:#002966;padding:20px 32px;text-align:center;">
            <img src="data:image/png;base64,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" alt="HEEVA Clinic" width="52" height="52" style="width:52px;height:52px;border-radius:12px;background:#ffffff;padding:4px;margin-bottom:8px;" />
            <div style="font-size:20px;font-weight:bold;color:#ffffff;">HEEVA Clinic</div>
            <div style="font-size:12px;color:#DDF7F2;">Your Health. Your Trust. Our Commitment.</div>
          </td>
        </tr>
        <tr><td style="padding:32px;">
          <h2 style="margin:0 0 16px;color:#002253;font-size:20px;">${title}</h2>
          ${bodyHtml}
        </td></tr>
        <tr>
          <td style="padding:16px 32px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
            HEEVA Clinic · Vesu, Surat · +91 98765 43210 · hello@heevaclinic.in
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

@Injectable()
export class AppointmentsService {
  constructor(
    private prisma: PrismaService,
    private email: EmailService,
    private log: ActivityLogService,
    private sheets: SheetsService,
  ) {}

  // ── Public: book an appointment ────────────────────────────────────────────
  // Workflow (Volume 2): Input → Validation (DTO) → DB → Patient email →
  // Admin notification → Status PENDING → Activity log
  async create(dto: CreateAppointmentDto, source = 'WEBSITE') {
    // 1. Validate date is not in the past
    const today = new Date().toISOString().slice(0, 10);
    if (dto.date < today) {
      throw new BadRequestException('Appointment date cannot be in the past');
    }

    // 2. Generate human-readable booking reference: HEEVA-XXXXXX
    const bookingRef = 'HEEVA-' + Math.random().toString(36).slice(2, 8).toUpperCase();

    // 3. Find or create the patient record (upsert by phone+email)
    let patientId: string | null = null;
    if (dto.patientEmail) {
      const existing = await this.prisma.patient.findUnique({
        where: { email_phone: { email: dto.patientEmail, phone: dto.patientPhone } },
      });
      if (existing) {
        patientId = existing.id;
        await this.prisma.patient.update({
          where: { id: existing.id },
          data: { firstName: dto.patientName.split(' ')[0] || '', lastName: dto.patientName.split(' ').slice(1).join(' ') || '' },
        });
      } else {
        const patient = await this.prisma.patient.create({
          data: {
            firstName: dto.patientName.split(' ')[0] || dto.patientName,
            lastName: dto.patientName.split(' ').slice(1).join(' ') || '',
            email: dto.patientEmail,
            phone: dto.patientPhone,
            dob: null,
            gender: dto.patientGender,
          },
        });
        patientId = patient.id;
      }
    }

    // 4. Resolve service — frontend sends the SLUG (e.g. "cardiac-evaluation"),
    //    so we match by id OR slug. If not found, book as General (never fail).
    let serviceId: string | null = null;
    let serviceName: string | null = null;
    if (dto.serviceId) {
      const svc = await this.prisma.service.findFirst({
        where: { OR: [{ id: dto.serviceId }, { slug: dto.serviceId }] },
      });
      serviceId = svc?.id ?? null;
      serviceName = svc?.name ?? null;
    }

    // 5. Create appointment
    const appointment = await this.prisma.appointment.create({
      data: {
        bookingRef,
        patientName: dto.patientName,
        patientPhone: dto.patientPhone,
        patientEmail: dto.patientEmail,
        patientAge: dto.patientAge,
        patientGender: dto.patientGender,
        patientId,
        serviceId,
        serviceName,
        date: dto.date,
        time: dto.time,
        type: dto.type || 'VISIT',
        reason: dto.reason,
        status: 'PENDING',
        source,
      },
    });

    // 6. Patient confirmation email
    if (dto.patientEmail) {
      await this.email.send({
        to: dto.patientEmail,
        subject: `Appointment Request Received — ${bookingRef}`,
        html: layout(
          'Appointment Request Received ✅',
          `
          <p>Dear <strong>${dto.patientName}</strong>,</p>
          <p>We have received your appointment request. Our team will call you shortly to confirm the slot.</p>
          <table cellpadding="8" style="background:#F2FBFA;border-radius:8px;margin:16px 0;font-size:14px;">
            <tr><td><strong>Booking Ref:</strong></td><td>${bookingRef}</td></tr>
            <tr><td><strong>Service:</strong></td><td>${serviceName || 'General Consultation'}</td></tr>
            <tr><td><strong>Date:</strong></td><td>${dto.date}</td></tr>
            <tr><td><strong>Time:</strong></td><td>${dto.time}</td></tr>
            <tr><td><strong>Status:</strong></td><td>Pending confirmation</td></tr>
          </table>
          <p style="font-size:13px;color:#64748b;">In case of any change, please contact the clinic at +91 98765 43210. This is an automated message — please do not reply.</p>
          `,
        ),
      });
    }

    // 7. Admin notification email (clinic inbox)
    await this.email.send({
      to: process.env.CLINIC_EMAIL || 'hello@heevaclinic.in',
      subject: `🔔 New Appointment Request — ${dto.patientName}`,
      html: layout(
        'New Appointment Request',
        `
        <p>A new appointment was booked via the website:</p>
        <table cellpadding="8" style="background:#F2FBFA;border-radius:8px;margin:16px 0;font-size:14px;">
          <tr><td><strong>Name:</strong></td><td>${dto.patientName}</td></tr>
          <tr><td><strong>Phone:</strong></td><td>${dto.patientPhone}</td></tr>
          <tr><td><strong>Email:</strong></td><td>${dto.patientEmail || '—'}</td></tr>
          <tr><td><strong>Service:</strong></td><td>${serviceName || 'General Consultation'}</td></tr>
          <tr><td><strong>Date/Time:</strong></td><td>${dto.date} at ${dto.time}</td></tr>
          <tr><td><strong>Reason:</strong></td><td>${dto.reason || '—'}</td></tr>
          <tr><td><strong>Ref:</strong></td><td>${bookingRef}</td></tr>
        </table>
        <p><a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/admin/appointments" style="background:#002966;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;">Open in Admin Dashboard →</a></p>
        `,
      ),
    });

    // 8. Activity log
    await this.log.record('SYSTEM', 'CREATE', 'Appointment', appointment.id, {
      ref: bookingRef,
      name: dto.patientName,
      source,
    });

    // 9. Google Sheets — append row (never blocks/fails the booking)
    void this.sheets.appendAppointment(appointment).catch(() => {});

    // 9. Return safe payload (never expose internal fields)
    return {
      bookingRef,
      patientName: appointment.patientName,
      serviceName,
      date: appointment.date,
      time: appointment.time,
      status: appointment.status,
      message: 'Appointment request received. Our team will call you to confirm.',
    };
  }

  // ── Public: lookup a booking by reference ──────────────────────────────────
  async findByRef(ref: string) {
    const a = await this.prisma.appointment.findUnique({ where: { bookingRef: ref.toUpperCase() } });
    if (!a) throw new NotFoundException('Booking not found');
    return {
      bookingRef: a.bookingRef,
      patientName: a.patientName,
      serviceName: a.serviceName,
      date: a.date,
      time: a.time,
      status: a.status,
    };
  }

  // ── Admin: list with filters + pagination ─────────────────────────────────
  async findAll(query: ListAppointmentsQuery) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 20;
    const where: any = {};
    if (query.status) where.status = query.status;
    if (query.date) where.date = query.date;
    if (query.q) {
      where.OR = [
        { patientName: { contains: query.q } },
        { patientPhone: { contains: query.q } },
        { bookingRef: { contains: query.q } },
        { patientEmail: { contains: query.q } },
      ];
    }
    const [items, total] = await Promise.all([
      this.prisma.appointment.findMany({
        where,
        orderBy: [{ date: 'desc' }, { time: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
        include: { service: { select: { id: true, name: true, slug: true } } },
      }),
      this.prisma.appointment.count({ where }),
    ]);
    return { items, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const a = await this.prisma.appointment.findUnique({
      where: { id },
      include: { patient: true, service: { select: { id: true, name: true, slug: true } } },
    });
    if (!a) throw new NotFoundException('Appointment not found');
    return a;
  }

  // ── Admin: update status / schedule ────────────────────────────────────────
  // Workflow: Status Update → Patient status email → Activity log
  async update(id: string, dto: UpdateAppointmentDto, actor: string) {
    const existing = await this.findOne(id);
    const appointment = await this.prisma.appointment.update({
      where: { id },
      data: {
        status: dto.status,
        date: dto.date,
        time: dto.time,
        adminNotes: dto.adminNotes,
        notes: dto.notes,
      },
    });

    if (dto.status && dto.status !== existing.status) {
      const statusCopy: Record<string, string> = {
        CONFIRMED: 'confirmed',
        COMPLETED: 'completed',
        CANCELLED: 'cancelled',
        NO_SHOW: 'marked as no-show',
      };
      if (existing.patientEmail && dto.status === 'CONFIRMED') {
        await this.email.send({
          to: existing.patientEmail,
          subject: `Your appointment is CONFIRMED — ${appointment.bookingRef}`,
          html: layout(
            'Appointment Confirmed ✅',
            `
            <p>Dear <strong>${appointment.patientName}</strong>,</p>
            <p>Your appointment at HEEVA Clinic has been <strong>confirmed</strong>.</p>
            <table cellpadding="8" style="background:#F2FBFA;border-radius:8px;margin:16px 0;font-size:14px;">
              <tr><td><strong>Booking Ref:</strong></td><td>${appointment.bookingRef}</td></tr>
              <tr><td><strong>Service:</strong></td><td>${appointment.serviceName || 'General Consultation'}</td></tr>
              <tr><td><strong>Date:</strong></td><td>${appointment.date}</td></tr>
              <tr><td><strong>Time:</strong></td><td>${appointment.time}</td></tr>
              <tr><td><strong>Doctor:</strong></td><td>Dr. Meet Naik</td></tr>
            </table>
            <p style="font-size:13px;color:#64748b;">Please arrive 10 minutes early. Carry any previous reports and a list of current medicines.</p>
            `,
          ),
        });
      }
    }

    // Google Sheets — keep status in sync (never blocks/fails the update)
    if (dto.status) {
      void this.sheets
        .updateAppointmentStatus(appointment.bookingRef, dto.status, dto.adminNotes ?? appointment.adminNotes)
        .catch(() => {});
    }

    await this.log.record(actor, 'UPDATE', 'Appointment', id, {
      ref: appointment.bookingRef,
      changes: dto,
    });
    return appointment;
  }

  async remove(id: string, actor: string) {
    const existing = await this.findOne(id);
    await this.prisma.appointment.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Appointment', id, { ref: existing.bookingRef });
    return { message: 'Appointment deleted' };
  }
}
