import { ApiProperty } from '@nestjs/swagger';

export class ThreadDataDto {
  @ApiProperty({
    description: 'Unique identifier of the thread',
    example: 'T104',
  })
  id!: string;

  @ApiProperty({
    description: 'Unique identifier of the thread creator',
    example: 'U003',
  })
  userId!: string;

  @ApiProperty({
    description: 'Title of the discussion thread',
    example: 'How do I implement JWT authentication in NestJS?',
  })
  title!: string;

  @ApiProperty({
    description: 'Content of the discussion thread',
    example:
      'I am currently learning NestJS and would like to understand how JWT authentication works.',
  })
  content!: string;

  @ApiProperty({
    description: 'Thread creation timestamp',
    example: '2026-12-23T09:53:07.055Z',
    format: 'date-time',
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Thread last modification timestamp',
    example: '2026-12-23T09:53:07.055Z',
    format: 'date-time',
  })
  updatedAt!: Date;
}

export class ThreadResponseDto {
  @ApiProperty({
    description: 'Successful thread creation message',
    example: 'Thread created successfully',
  })
  message!: string;

  @ApiProperty({
    description: 'Information about the created thread',
    type: ThreadDataDto,
  })
  data!: ThreadDataDto;
}

export class UpdateThreadResponseDto extends ThreadResponseDto {
  @ApiProperty({
    description: 'Successful thread update message',
    example: 'Thread updated successfully',
  })
  declare message: string;

  @ApiProperty({
    description: 'Information about the updated thread',
    type: ThreadDataDto,
  })
  declare data: ThreadDataDto;
}