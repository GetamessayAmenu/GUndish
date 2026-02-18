import { IsEmail, IsOptional, IsString, MinLength, Matches } from 'class-validator';

const PHONE_REGEX = /^\+?[0-9]{10,15}$/;

export class RegisterDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @Matches(PHONE_REGEX, { message: 'Phone must be 10–15 digits, optional +' })
  phone?: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  displayName?: string;

  /** If true, user is created with SELLER role. */
  @IsOptional()
  @IsString()
  asSeller?: 'true' | '1';
}
