import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiExtraModels,
  getSchemaPath,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterResponseDto } from './dto/register-response.dto.js';
import { BadRequestResponseDto } from '../common/dto/error-response.dto.js';
import { ValidationErrorResponseDto } from '../common/dto/validation-error-response.dto.js';
import { InternalServerErrorResponseDto } from '../common/dto/internal-server-error-response.dto.js';
import { LoginResponseDto } from './dto/login-response.dto.js';
import { UnauthorizedResponseDto } from '../common/dto/error-response.dto.js';

@ApiTags('Auth')
@ApiExtraModels(BadRequestResponseDto, ValidationErrorResponseDto)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // REGISTER USER
  @ApiOperation({
    summary: 'Register a new user',
    description:
      'Create a new user account with a unique email address and securely hashed password.',
  })
  @ApiCreatedResponse({
    description: 'User registered successfully',
    type: RegisterResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid input or email already registered',
    schema: {
      oneOf: [
        {
          $ref: getSchemaPath(ValidationErrorResponseDto),
        },
        {
          $ref: getSchemaPath(BadRequestResponseDto),
        },
      ],
    },
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // LOGIN USER
  @ApiOperation({
    summary: 'Log in a registered user',
    description:
      'Authenticate a registered user using their email and password, and return a JWT access token.',
  })
  @ApiOkResponse({
    description: 'User logged in successfully',
    type: LoginResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid email format or request body',
    type: ValidationErrorResponseDto,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid email or password',
    type: UnauthorizedResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected internal server error',
    type: InternalServerErrorResponseDto,
  })
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
