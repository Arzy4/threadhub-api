import { Controller, Get, Param } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiExtraModels,
  getSchemaPath,
} from '@nestjs/swagger';
import { UsersService } from './users.service.js';
import { UserIdDto } from './dto/user-id.dto.js';
import { UserResponseDto } from './dto/user-response.dto.js';

import { NotFoundResponseDto } from '../common/dto/error-response.dto.js';
import { ValidationErrorResponseDto } from '../common/dto/validation-error-response.dto.js';
import { InternalServerErrorResponseDto } from '../common/dto/internal-server-error-response.dto.js';

@ApiTags('Users')
@ApiExtraModels(ValidationErrorResponseDto, NotFoundResponseDto)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET USER BY ID
  @ApiOperation({
    summary: 'Retrieve a public user profile',
    description:
      'Retrieve public profile information of a registered user based on their unique user ID. Authentication is not required.',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the user',
    required: true,
    example: 'U001',
    schema: {
      type: 'string',
      pattern: '^U[0-9]{3,}$',
    },
  })
  @ApiOkResponse({
    description: 'User profile retrieved successfully',
    type: UserResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid user ID format',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(ValidationErrorResponseDto),
        },
      ],
      example: {
        message: ['User ID must follow the format U001'],
        error: 'Bad Request',
        statusCode: 400,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(NotFoundResponseDto),
        },
      ],
      example: {
        message: 'User not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @Get(':id')
  getUserById(@Param() params: UserIdDto) {
    return this.usersService.getUserById(params.id);
  }
}
