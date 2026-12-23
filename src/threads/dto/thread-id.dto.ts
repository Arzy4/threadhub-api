import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, Matches } from 'class-validator';

export class ThreadIdDto {
  @ApiProperty({
    description: 'Unique identifier of the discussion thread',
    example: 'T104',
    pattern: '^T[0-9]{3,}$',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^T[0-9]{3,}$/, {
    message: 'Thread ID must follow the format T101',
  })
  id!: string;
}
