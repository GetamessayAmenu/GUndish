import { IsEmail, IsOptional, IsString, MinLength, Matches } from 'class-validator';

const PHONE_REGEX = /^\+?[0-9]{10,15}$/;

export class LoginDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @Matches(PHONE_REGEX, { message: 'Phone must be 10–15 digits, optional +' })
  phone?: string;

  @IsString()
  @MinLength(1)
  password: string;
}
