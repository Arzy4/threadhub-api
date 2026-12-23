import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // GET USER BY ID
  async getUserById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        username: true,
        createdAt: true,
      },
    });

    // CHECK USER EXISTENCE
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // RETURN USER PROFILE
    return {
      message: 'User profile retrieved successfully',
      data: user,
    };
  }
}