import { IsBoolean, IsInt, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateDoctorDto {
  @IsString() @MinLength(3) name!: string;
  @IsOptional() @IsString() slug?: string;
  @IsString() @MinLength(3) title!: string;
  @IsString() @MinLength(3) specialty!: string;
  @IsString() @MinLength(20) bio!: string;
  @IsOptional() @IsString() education?: string; // JSON array
  @IsOptional() @IsInt() experience?: number;
  @IsOptional() @IsString() photoUrl?: string;
  @IsOptional() @IsBoolean() isActive?: boolean;
  @IsOptional() @IsInt() sortOrder?: number;
}

export class UpdateDoctorDto {
  @IsOptional() @IsString() @MinLength(3) name?: string;
  @IsOptional() @IsString() slug?: string;
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() specialty?: string;
  @IsOptional() @IsString() bio?: string;
  @IsOptional() @IsString() education?: string;
  @IsOptional() @IsInt() experience?: number;
  @IsOptional() @IsString() photoUrl?: string;
  @IsOptional() @IsBoolean() isActive?: boolean;
  @IsOptional() @IsInt() sortOrder?: number;
}
