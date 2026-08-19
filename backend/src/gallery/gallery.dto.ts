import { IsBoolean, IsInt, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateGalleryDto {
  @IsString() @MinLength(3) title!: string;
  @IsOptional() @IsString() caption?: string;
  @IsString() imageUrl!: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsInt() sortOrder?: number;
  @IsOptional() @IsBoolean() isActive?: boolean;
}

export class UpdateGalleryDto {
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() caption?: string;
  @IsOptional() @IsString() imageUrl?: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsInt() sortOrder?: number;
  @IsOptional() @IsBoolean() isActive?: boolean;
}
