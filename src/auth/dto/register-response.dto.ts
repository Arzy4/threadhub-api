import { ApiProperty } from '@nestjs/swagger';

export class RegisteredUserDto {
  @ApiProperty({
    description: 'Unique identifier of the registered user',
    example: 'U003',
  })
  id!: string;

  @ApiProperty({
    description: 'Username of the registered user',
    example: 'robby',
  })
  username!: string;

  @ApiProperty({
    description: 'Email address of the registered user',
    example: 'robby@example.com',
    format: 'email',
  })
  email!: string;

  @ApiProperty({
    description: 'User registration timestamp',
    example: '2026-12-23T08:03:00.344Z',
    format: 'date-time',
  })
  createdAt!: Date;
}

export class RegisterResponseDto {
  @ApiProperty({
    description: 'Successful registration message',
    example: 'User registered successfully',
  })
  message!: string;

  @ApiProperty({
    description: 'Information about the registered user',
    type: RegisteredUserDto,
  })
  data!: RegisteredUserDto;
}