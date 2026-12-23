import { ApiProperty } from '@nestjs/swagger';
import { ThreadWithUserDto } from './get-threads-response.dto.js';

export class ThreadDetailResponseDto {
  @ApiProperty({
    description: 'Successful thread retrieval message',
    example: 'Thread retrieved successfully',
  })
  message!: string;

  @ApiProperty({
    description: 'Detailed thread information with its creator',
    type: ThreadWithUserDto,
  })
  data!: ThreadWithUserDto;
}