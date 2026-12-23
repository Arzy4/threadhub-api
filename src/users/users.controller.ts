import {
  Controller,
  Get,
  Param,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UserIdDto } from './dto/user-id.dto.js';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  // GET USER BY ID
  @Get(':id')
  getUserById(@Param() params: UserIdDto) {
    return this.usersService.getUserById(params.id);
  }
}