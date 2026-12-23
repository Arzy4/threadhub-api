import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  IsByteLength,
} from 'class-validator';

export class LoginDto {
  // EMAIL VALIDATION
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(254)
  email!: string;

  // PASSWORD VALIDATION
  @IsString()
  @IsNotEmpty()
  @IsByteLength(1, 72)
  password!: string;
}