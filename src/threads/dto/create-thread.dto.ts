import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateThreadDto {
  // TITLE VALIDATION
  @ApiProperty({
    description: 'Title of the discussion thread',
    example: 'How do I implement JWT authentication in NestJS?',
    minLength: 5,
    maxLength: 200,
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(200)
  title!: string;

  // CONTENT VALIDATION
  @ApiProperty({
    description: 'Detailed content of the discussion thread',
    example:
      'I am currently learning NestJS and would like to understand how JWT authentication works.',
    minLength: 10,
    maxLength: 5000,
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @MaxLength(5000)
  content!: string;
}
