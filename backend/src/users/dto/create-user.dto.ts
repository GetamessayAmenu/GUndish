import { IsEmail, IsOptional, IsString, MinLength, Matches } from 'class-validator';

/**
 * Phone: E.164-style (optional +, digits only, 10–15 chars).
 * Either email or phone must be provided (validated in service).
 */
const PHONE_REGEX = /^\+?[0-9]{10,15}$/;

export class CreateUserDto {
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
}
