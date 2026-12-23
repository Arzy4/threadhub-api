import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  getHello(): string {
    return 'Hello World!';
  }

  async checkHealth() {
    const userCount = await this.prisma.user.count();

    return {
      message: 'ThreadHub API is running successfully',
      status: 'healthy',
      database: 'connected',
      userCount,
      timestamp: new Date().toISOString(),
    };
  }
}
