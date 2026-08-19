import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateMessageDto {
  @IsString() @MinLength(2) @MaxLength(80) name!: string;
  @IsEmail() email!: string;
  @IsOptional() @IsString() phone?: string;
  @IsString() @MinLength(3) @MaxLength(150) subject!: string;
  @IsString() @MinLength(10) @MaxLength(2000) message!: string;
}

export class UpdateMessageDto {
  @IsOptional() @IsString() status?: string; // NEW | IN_PROGRESS | RESOLVED | CLOSED
  @IsOptional() isRead?: boolean;
}
