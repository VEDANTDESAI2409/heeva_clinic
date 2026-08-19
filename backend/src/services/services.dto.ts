import { IsBoolean, IsInt, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateServiceDto {
  @IsString() @MinLength(3) name!: string;
  @IsOptional() @IsString() slug?: string;
  @IsString() @MinLength(10) shortDescription!: string;
  @IsString() @MinLength(20) description!: string;
  @IsOptional() @IsString() icon?: string;
  @IsOptional() @IsString() imageUrl?: string;
  @IsOptional() @IsString() features?: string; // JSON array of strings
  @IsOptional() @IsBoolean() isActive?: boolean;
  @IsOptional() @IsInt() sortOrder?: number;
  @IsOptional() @IsString() seoTitle?: string;
  @IsOptional() @IsString() seoDescription?: string;
}

export class UpdateServiceDto {
  @IsOptional() @IsString() @MinLength(3) name?: string;
  @IsOptional() @IsString() slug?: string;
  @IsOptional() @IsString() shortDescription?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() icon?: string;
  @IsOptional() @IsString() imageUrl?: string;
  @IsOptional() @IsString() features?: string;
  @IsOptional() @IsBoolean() isActive?: boolean;
  @IsOptional() @IsInt() sortOrder?: number;
  @IsOptional() @IsString() seoTitle?: string;
  @IsOptional() @IsString() seoDescription?: string;
}
