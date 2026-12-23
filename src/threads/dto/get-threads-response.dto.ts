import { ApiProperty } from '@nestjs/swagger';
import { ThreadDataDto } from './create-thread-response.dto.js';

export class ThreadAuthorDto {
  @ApiProperty({
    description: 'Unique identifier of the thread creator',
    example: 'U001',
  })
  id!: string;

  @ApiProperty({
    description: 'Username of the thread creator',
    example: 'johndoe',
  })
  username!: string;
}

export class ThreadWithUserDto extends ThreadDataDto {
  @ApiProperty({
    description: 'Public information about the thread creator',
    type: ThreadAuthorDto,
  })
  user!: ThreadAuthorDto;
}

export class ThreadsResponseDto {
  @ApiProperty({
    description: 'Successful threads retrieval message',
    example: 'Threads retrieved successfully',
  })
  message!: string;

  @ApiProperty({
    description: 'List of discussion threads with their creators',
    type: [ThreadWithUserDto],
  })
  data!: ThreadWithUserDto[];
}

export class MyThreadsResponseDto extends ThreadsResponseDto {
  @ApiProperty({
    description: 'Successful retrieval message for the authenticated user’s threads',
    example: 'Your threads retrieved successfully',
  })
  declare message: string;
}