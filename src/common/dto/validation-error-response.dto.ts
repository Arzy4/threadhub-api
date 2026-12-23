import { ApiProperty } from '@nestjs/swagger';

export class ValidationErrorResponseDto {
  @ApiProperty({
    description: 'List of input validation errors',
    type: [String],
    example: [
      'email must be an email',
      'password must be longer than or equal to 8 characters',
    ],
  })
  message!: string[];

  @ApiProperty({
    description: 'HTTP error name',
    example: 'Bad Request',
  })
  error!: string;

  @ApiProperty({
    description: 'HTTP status code',
    example: 400,
  })
  statusCode!: number;
}