import { ApiProperty } from '@nestjs/swagger';

export class InternalServerErrorResponseDto {
  @ApiProperty({
    description: 'HTTP status code',
    example: 500,
  })
  statusCode!: number;

  @ApiProperty({
    description: 'Generic internal server error message',
    example: 'Internal server error',
  })
  message!: string;
}