import { IsBoolean, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateBlogDto {
  @IsString() @MinLength(5) title!: string;
  @IsOptional() @IsString() slug?: string;
  @IsString() @MinLength(20) excerpt!: string;
  @IsString() @MinLength(50) content!: string;
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsString() author?: string;
  @IsOptional() @IsString() tags?: string; // JSON array
  @IsOptional() @IsBoolean() published?: boolean;
  @IsOptional() @IsString() seoTitle?: string;
  @IsOptional() @IsString() seoDescription?: string;
}

export class UpdateBlogDto {
  @IsOptional() @IsString() @MinLength(5) title?: string;
  @IsOptional() @IsString() slug?: string;
  @IsOptional() @IsString() excerpt?: string;
  @IsOptional() @IsString() content?: string;
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsString() author?: string;
  @IsOptional() @IsString() tags?: string;
  @IsOptional() @IsBoolean() published?: boolean;
  @IsOptional() @IsString() seoTitle?: string;
  @IsOptional() @IsString() seoDescription?: string;
}
