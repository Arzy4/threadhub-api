import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
  IsByteLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({
    description: 'Username of the registered user',
    example: 'robby',
    minLength: 3,
    maxLength: 30,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(30)
  username!: string;

  @ApiProperty({
    description: 'Email of the registered user',
    example: 'robby@example.com',
    minLength: 3,
    maxLength: 30,
  })
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @ApiProperty({
    description: 'Password of the registered user',
    example: 'robby123',
    minLength: 3,
    maxLength: 30,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @IsByteLength(8, 72)
  password!: string;
}
