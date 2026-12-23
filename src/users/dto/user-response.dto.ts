import { ApiProperty } from '@nestjs/swagger';

export class PublicUserDto {
  @ApiProperty({
    description: 'Unique identifier of the user',
    example: 'U001',
  })
  id!: string;

  @ApiProperty({
    description: 'Username of the user',
    example: 'johndoe',
  })
  username!: string;

  @ApiProperty({
    description: 'User registration timestamp',
    example: '2026-04-20T10:00:00.000Z',
    format: 'date-time',
  })
  createdAt!: Date;
}

export class UserResponseDto {
  @ApiProperty({
    description: 'Successful user profile retrieval message',
    example: 'User profile retrieved successfully',
  })
  message!: string;

  @ApiProperty({
    description: 'Public profile information of the user',
    type: PublicUserDto,
  })
  data!: PublicUserDto;
}