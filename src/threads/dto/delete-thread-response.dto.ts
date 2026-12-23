import { ApiProperty } from '@nestjs/swagger';

export class DeleteThreadResponseDto {
  @ApiProperty({
    description: 'Successful thread deletion message',
    example: 'Thread deleted successfully',
  })
  message!: string;
}