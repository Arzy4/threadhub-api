import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, Matches } from 'class-validator';

export class UserIdDto {
  @ApiProperty({
    description: 'Unique identifier of the user',
    example: 'U001',
    pattern: '^U[0-9]{3,}$',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^U[0-9]{3,}$/, {
    message: 'User ID must follow the format U001',
  })
  id!: string;
}
