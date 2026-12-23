import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  IsByteLength,
} from 'class-validator';

export class LoginDto {
  // EMAIL VALIDATION
   @ApiProperty({
    description: 'Registered email address of the user',
    example: 'johndoe@example.com',
    format: 'email',
    maxLength: 254,
  })
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(254)
  email!: string;

  // PASSWORD VALIDATION
  @ApiProperty({
    description: 'Password of the registered user',
    example: 'ThreadHub123',
    format: 'password',
    writeOnly: true,
  })
  @IsString()
  @IsNotEmpty()
  @IsByteLength(1, 72)
  password!: string;
}