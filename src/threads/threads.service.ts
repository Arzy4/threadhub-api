import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { CreateThreadDto } from './dto/create-thread.dto.js';
import { UpdateThreadDto } from './dto/update-thread.dto.js';

@Injectable()
export class ThreadsService {
  constructor(private readonly prisma: PrismaService) {}

  // CREATE THREAD
  async createThread(userId: string, createThreadDto: CreateThreadDto) {
    const { title, content } = createThreadDto;

    const thread = await this.prisma.thread.create({
      data: {
        userId,
        title,
        content,
      },
      select: {
        id: true,
        userId: true,
        title: true,
        content: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      message: 'Thread created successfully',
      data: thread,
    };
  }

  // GET ALL THREADS
  async getAllThreads() {
    const threads = await this.prisma.thread.findMany({
      select: {
        id: true,
        userId: true,
        title: true,
        content: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      message: 'All threads retrieved successfully',
      data: threads,
    };
  }

  // GET MY THREADS
  async getMyThreads(userId: string) {
    const threads = await this.prisma.thread.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        userId: true,
        title: true,
        content: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      message: 'Your threads retrieved successfully',
      data: threads,
    };
  }

  // GET THREAD BY ID
  async getThreadById(id: string) {
    const thread = await this.prisma.thread.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        userId: true,
        title: true,
        content: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    // CHECK THREAD EXISTENCE
    if (!thread) {
      throw new NotFoundException('Thread not found');
    }

    return {
      message: 'Thread retrieved successfully',
      data: thread,
    };
  }

  // UPDATE THREAD
  async updateThread(
    id: string,
    userId: string,
    updateThreadDto: UpdateThreadDto,
  ) {
    const { title, content } = updateThreadDto;

    // CHECK THREAD EXISTENCE
    const thread = await this.prisma.thread.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        userId: true,
      },
    });

    if (!thread) {
      throw new NotFoundException('Thread not found');
    }

    // CHECK THREAD OWNERSHIP
    if (thread.userId !== userId) {
      throw new ForbiddenException(
        'You are not authorized to update this thread',
      );
    }

    // UPDATE THREAD
    try {
      const updatedThread = await this.prisma.thread.update({
        where: {
          id,
          userId,
        },
        data: {
          title,
          content,
        },
        select: {
          id: true,
          userId: true,
          title: true,
          content: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      return {
        message: 'Thread updated successfully',
        data: updatedThread,
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Thread not found');
      }

      throw error;
    }
  }

  // DELETE THREAD
  async deleteThread(id: string, userId: string) {
    // CHECK THREAD EXISTENCE
    const thread = await this.prisma.thread.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        userId: true,
      },
    });

    if (!thread) {
      throw new NotFoundException('Thread not found');
    }

    // CHECK THREAD OWNERSHIP
    if (thread.userId !== userId) {
      throw new ForbiddenException(
        'You are not authorized to delete this thread',
      );
    }

    // DELETE THREAD
    try {
      await this.prisma.thread.delete({
        where: {
          id,
          userId,
        },
      });

      return {
        message: 'Thread deleted successfully',
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Thread not found');
      }

      throw error;
    }
  }
}
