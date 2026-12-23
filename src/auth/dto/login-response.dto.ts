import { ApiProperty } from '@nestjs/swagger';
import { RegisteredUserDto } from './register-response.dto.js';

export class LoginDataDto {
  @ApiProperty({
    description: 'JWT access token used to authenticate protected requests',
    example: 'example-jwt-access-token',
  })
  accessToken!: string;

  @ApiProperty({
    description: 'Information about the authenticated user',
    type: RegisteredUserDto,
  })
  user!: RegisteredUserDto;
}

export class LoginResponseDto {
  @ApiProperty({
    description: 'Successful login message',
    example: 'User logged in successfully',
  })
  message!: string;

  @ApiProperty({
    description: 'Authentication token and authenticated user information',
    type: LoginDataDto,
  })
  data!: LoginDataDto;
}