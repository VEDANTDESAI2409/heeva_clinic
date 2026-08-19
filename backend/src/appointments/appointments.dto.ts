import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';

/** Public booking payload (Volume 8 — POST /api/v1/appointments) */
export class CreateAppointmentDto {
  @IsString()
  @MinLength(2, { message: 'Please enter your full name' })
  @MaxLength(80)
  patientName!: string;

  @IsString()
  @Matches(/^[+]?[\d\s-]{10,15}$/, { message: 'Please enter a valid phone number' })
  patientPhone!: string;

  @IsOptional()
  @IsEmail({}, { message: 'Please enter a valid email' })
  patientEmail?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(120)
  patientAge?: number;

  @IsOptional()
  @IsString()
  patientGender?: string;

  @IsOptional()
  @IsString()
  serviceId?: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Date must be YYYY-MM-DD' })
  date!: string;

  @IsString()
  @Matches(/^\d{2}:\d{2}$/, { message: 'Time must be HH:MM' })
  time!: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}

/** Admin updates an appointment (status/notes/schedule) */
export class UpdateAppointmentDto {
  @IsOptional()
  @IsString()
  @Matches(/^(PENDING|CONFIRMED|COMPLETED|CANCELLED|NO_SHOW)$/, {
    message: 'Status must be one of: PENDING, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW',
  })
  status?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{2}:\d{2}$/)
  time?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  adminNotes?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}

export class ListAppointmentsQuery {
  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  date?: string;

  @IsOptional()
  @IsString()
  q?: string; // search by name / phone / bookingRef

  @IsOptional()
  page?: number;

  @IsOptional()
  limit?: number;
}
