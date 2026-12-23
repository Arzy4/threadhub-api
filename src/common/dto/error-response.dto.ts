import { ApiProperty } from '@nestjs/swagger';

// BASE ERROR RESPONSE
export class ErrorResponseDto {
  @ApiProperty({
    description: 'Error message explaining the failure',
    example: 'An error occurred',
  })
  message!: string;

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

// 400 BAD REQUEST
export class BadRequestResponseDto extends ErrorResponseDto {
  @ApiProperty({
    example: 'Email is already registered',
  })
  declare message: string;

  @ApiProperty({
    example: 'Bad Request',
  })
  declare error: string;

  @ApiProperty({
    example: 400,
  })
  declare statusCode: number;
}

// 401 INVALID CREDENTIALS
export class UnauthorizedResponseDto extends ErrorResponseDto {
  @ApiProperty({
    example: 'Invalid email or password',
  })
  declare message: string;

  @ApiProperty({
    example: 'Unauthorized',
  })
  declare error: string;

  @ApiProperty({
    example: 401,
  })
  declare statusCode: number;
}

// 401 JWT AUTHENTICATION FAILURE
export class JwtUnauthorizedResponseDto {
  @ApiProperty({
    example: 'Unauthorized',
  })
  message!: string;

  @ApiProperty({
    example: 401,
  })
  statusCode!: number;
}

// 403 FORBIDDEN
export class ForbiddenResponseDto extends ErrorResponseDto {
  @ApiProperty({
    example: 'You are not authorized to update this thread',
  })
  declare message: string;

  @ApiProperty({
    example: 'Forbidden',
  })
  declare error: string;

  @ApiProperty({
    example: 403,
  })
  declare statusCode: number;
}

// 404 NOT FOUND
export class NotFoundResponseDto extends ErrorResponseDto {
  @ApiProperty({
    example: 'Thread not found',
  })
  declare message: string;

  @ApiProperty({
    example: 'Not Found',
  })
  declare error: string;

  @ApiProperty({
    example: 404,
  })
  declare statusCode: number;
}