import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpsertSettingDto {
  @IsString() @MinLength(2) key!: string;
  @IsString() value!: string; // JSON string
  @IsOptional() @IsString() group?: string;
  @IsOptional() @IsString() label?: string;
}
