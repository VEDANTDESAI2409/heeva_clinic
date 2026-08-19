import { IsBoolean, IsInt, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateTestimonialDto {
  @IsString() @MinLength(2) patientName!: string;
  @IsInt() @Min(1) @Max(5) rating!: number;
  @IsString() @MinLength(10) content!: string;
  @IsOptional() @IsString() service?: string;
  @IsOptional() @IsBoolean() isApproved?: boolean;
  @IsOptional() @IsBoolean() isFeatured?: boolean;
}

export class UpdateTestimonialDto {
  @IsOptional() @IsString() patientName?: string;
  @IsOptional() @IsInt() @Min(1) @Max(5) rating?: number;
  @IsOptional() @IsString() @MinLength(10) content?: string;
  @IsOptional() @IsString() service?: string;
  @IsOptional() @IsBoolean() isApproved?: boolean;
  @IsOptional() @IsBoolean() isFeatured?: boolean;
}
