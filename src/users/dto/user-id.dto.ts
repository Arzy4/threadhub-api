import {
  IsString,
  IsNotEmpty,
  Matches,
} from 'class-validator';

export class UserIdDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^U[0-9]{3,}$/, {
    message: 'User ID must follow the format U001',
  })
  id!: string;
}