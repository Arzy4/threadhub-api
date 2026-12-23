import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from '../dto/login.dto.js';
import { RegisterDto } from '../dto/register.dto.js';
import * as bcrypt from 'bcrypt';
import { JwtPayload } from './interfaces/jwt-payload.interface.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // REGISTER USER
  async register(registerDto: RegisterDto) {
    const { username, password } = registerDto;
    const email = registerDto.email.toLowerCase();

    // CHECK EXISTING USER
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new BadRequestException('Email is laready registere');
    }

    // HASH PASSWORD
    const passwordHash = await bcrypt.hash(password, 12);

    // CREATE USER
    try {
      const user = await this.prisma.user.create({
        data: {
          username,
          email,
          passwordHash,
        },
        select: {
          id: true,
          username: true,
          email: true,
          createdAt: true,
        },
      });

      return {
        message: 'User registered successfully',
        data: user,
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new BadRequestException('Email is already registered');
      }
      throw error;
    }
  }

  // LOGIN USER
  async login(loginDto: LoginDto) {
    const { password } = loginDto;
    const email = loginDto.email.toLowerCase();

    // FIND USER BY EMAIL
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // VERIFY PASSWORD
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // CREATE JWT PAYLOAD
    const payload: JwtPayload = {
      sub: user.id,
    };

    // GENERATE ACCESS TOKEN
    const accessToken = await this.jwtService.signAsync(payload);

    // RETURN LOGIN RESPONSE
    return {
      message: 'User logged in successfully',
      data: {
        accessToken,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          createdAt: user.createdAt,
        },
      },
    };
  }
}
