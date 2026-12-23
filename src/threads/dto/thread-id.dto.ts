import {
  IsString,
  IsNotEmpty,
  Matches,
} from 'class-validator';

export class ThreadIdDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^T[0-9]{3,}$/, {
    message: 'Thread ID must follow the format T101',
  })
  id!: string;
}