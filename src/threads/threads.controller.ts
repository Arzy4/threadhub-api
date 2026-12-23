import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiExtraModels,
  getSchemaPath,
  ApiForbiddenResponse,
} from '@nestjs/swagger';
import { ThreadsService } from './threads.service.js';
import { CreateThreadDto } from './dto/create-thread.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { ThreadIdDto } from './dto/thread-id.dto.js';
import { UpdateThreadDto } from './dto/update-thread.dto.js';
import {
  ThreadResponseDto,
  UpdateThreadResponseDto,
} from './dto/create-thread-response.dto.js';
import {
  ThreadsResponseDto,
  MyThreadsResponseDto,
} from './dto/get-threads-response.dto.js';
import {
  JwtUnauthorizedResponseDto,
  NotFoundResponseDto,
  ForbiddenResponseDto,
} from '../common/dto/error-response.dto.js';
import { ValidationErrorResponseDto } from '../common/dto/validation-error-response.dto.js';
import { InternalServerErrorResponseDto } from '../common/dto/internal-server-error-response.dto.js';
import { ThreadDetailResponseDto } from './dto/get-thread-id-response.dto.js';
import { DeleteThreadResponseDto } from './dto/delete-thread-response.dto.js';

@ApiTags('Threads')
@ApiExtraModels(
  ValidationErrorResponseDto,
  NotFoundResponseDto,
  ForbiddenResponseDto,
)
@Controller('threads')
export class ThreadsController {
  constructor(private readonly threadsService: ThreadsService) {}

  // CREATE THREAD
  @ApiOperation({
    summary: 'Create a new discussion thread',
    description:
      'Create a new discussion thread belonging to the currently authenticated user.',
  })
  @ApiBearerAuth()
  @ApiCreatedResponse({
    description: 'Thread created successfully',
    type: ThreadResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid or missing title or content',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(ValidationErrorResponseDto),
        },
      ],
      example: {
        message: [
          'title must be longer than or equal to 5 characters',
          'content must be longer than or equal to 10 characters',
        ],
        error: 'Bad Request',
        statusCode: 400,
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid, or expired access token',
    type: JwtUnauthorizedResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @UseGuards(JwtAuthGuard)
  @Post()
  createThread(
    @CurrentUser('id') userId: string,
    @Body() createThreadDto: CreateThreadDto,
  ) {
    return this.threadsService.createThread(userId, createThreadDto);
  }

  // GET ALL THREADS
  @ApiOperation({
    summary: 'Retrieve all discussion threads',
    description:
      "Retrieve all discussion threads along with their creators' public information, ordered from newest to oldest. Authentication is not required.",
  })
  @ApiOkResponse({
    description: 'Threads retrieved successfully',
    type: ThreadsResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @Get()
  getAllThreads() {
    return this.threadsService.getAllThreads();
  }

  // GET MY THREADS
  @ApiOperation({
    summary: 'Retrieve authenticated user’s discussion threads',
    description:
      'Retrieve all discussion threads belonging to the currently authenticated user, ordered from newest to oldest.',
  })
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'Your threads retrieved successfully',
    type: MyThreadsResponseDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid, or expired access token',
    type: JwtUnauthorizedResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @UseGuards(JwtAuthGuard)
  @Get('my-threads')
  getMyThreads(@CurrentUser('id') userId: string) {
    return this.threadsService.getMyThreads(userId);
  }

  // GET THREADS BY ID
  @ApiOperation({
    summary: 'Retrieve a specific discussion thread',
    description:
      'Retrieve detailed information about a discussion thread and its creator based on the unique thread ID. Authentication is not required.',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the thread',
    required: true,
    example: 'T104',
    schema: {
      type: 'string',
      pattern: '^T[0-9]{3,}$',
    },
  })
  @ApiOkResponse({
    description: 'Thread retrieved successfully',
    type: ThreadDetailResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid thread ID format',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(ValidationErrorResponseDto),
        },
      ],
      example: {
        message: ['Thread ID must follow the format T101'],
        error: 'Bad Request',
        statusCode: 400,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Thread not found',
    type: NotFoundResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @Get(':id')
  getThreadById(@Param() params: ThreadIdDto) {
    return this.threadsService.getThreadById(params.id);
  }

  // UPDATE THREADS BY ID
  @ApiOperation({
    summary: 'Update an existing discussion thread',
    description:
      'Update the title and content of an existing discussion thread. Authentication is required, and only the thread creator is authorized to update the thread.',
  })
  @ApiBearerAuth()
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the thread',
    required: true,
    example: 'T104',
    schema: {
      type: 'string',
      pattern: '^T[0-9]{3,}$',
    },
  })
  @ApiOkResponse({
    description: 'Thread updated successfully',
    type: UpdateThreadResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid thread ID or request body',
    content: {
      'application/json': {
        schema: {
          $ref: getSchemaPath(ValidationErrorResponseDto),
        },
        examples: {
          invalidThreadId: {
            summary: 'Invalid thread ID format',
            value: {
              message: ['Thread ID must follow the format T101'],
              error: 'Bad Request',
              statusCode: 400,
            },
          },
          invalidRequestBody: {
            summary: 'Invalid request body',
            value: {
              message: [
                'title must be longer than or equal to 5 characters',
                'content must be longer than or equal to 10 characters',
              ],
              error: 'Bad Request',
              statusCode: 400,
            },
          },
        },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid, or expired access token',
    type: JwtUnauthorizedResponseDto,
  })
  @ApiForbiddenResponse({
    description: 'User is not authorized to update this thread',
    type: ForbiddenResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Thread not found',
    type: NotFoundResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  updateThread(
    @Param() params: ThreadIdDto,
    @CurrentUser('id') userId: string,
    @Body() UpdateThreadDto: UpdateThreadDto,
  ) {
    return this.threadsService.updateThread(params.id, userId, UpdateThreadDto);
  }

  // DELETE THREADS BY ID
  @ApiOperation({
    summary: 'Delete an existing discussion thread',
    description:
      'Permanently delete an existing discussion thread. Authentication is required, and only the thread creator is authorized to delete the thread.',
  })
  @ApiBearerAuth()
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the thread',
    required: true,
    example: 'T104',
    schema: {
      type: 'string',
      pattern: '^T[0-9]{3,}$',
    },
  })
  @ApiOkResponse({
    description: 'Thread deleted successfully',
    type: DeleteThreadResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid thread ID format',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(ValidationErrorResponseDto),
        },
      ],
      example: {
        message: ['Thread ID must follow the format T101'],
        error: 'Bad Request',
        statusCode: 400,
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid, or expired access token',
    type: JwtUnauthorizedResponseDto,
  })
  @ApiForbiddenResponse({
    description: 'User is not authorized to delete this thread',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(ForbiddenResponseDto),
        },
      ],
      example: {
        message: 'You are not authorized to delete this thread',
        error: 'Forbidden',
        statusCode: 403,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Thread not found',
    type: NotFoundResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteThread(
    @Param() params: ThreadIdDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.threadsService.deleteThread(params.id, userId);
  }
}
