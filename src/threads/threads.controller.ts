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
import { ThreadsService } from './threads.service.js';
import { CreateThreadDto } from './dto/create-thread.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { ThreadIdDto } from './dto/thread-id.dto.js';
import { UpdateThreadDto } from './dto/update-thread.dto.js';

@Controller('threads')
export class ThreadsController {
  constructor(
    private readonly threadsService: ThreadsService,
  ) {}

  // CREATE THREAD
  @UseGuards(JwtAuthGuard)
  @Post()
  createThread(
    @CurrentUser('id') userId: string,
    @Body() createThreadDto: CreateThreadDto,
  ) {
    return this.threadsService.createThread(
      userId,
      createThreadDto,
    );
  }

    // GET ALL THREADS
    @Get()
    getAllThreads() {
        return this.threadsService.getAllThreads();
    } 

    // GET MY THREADS
    @UseGuards(JwtAuthGuard)
    @Get('my-threads')
    getMyThreads(@CurrentUser('id') userId: string) {
        return this.threadsService.getMyThreads(userId);
    }

    // GET THREADS BY ID
    @Get(':id')
    getThreadById(@Param() params: ThreadIdDto) {
        return this.threadsService.getThreadById(params.id);
    }

    // UPDATE THREADS BY ID
    @UseGuards(JwtAuthGuard)
    @Put(':id')
    updateThread(
        @Param() params: ThreadIdDto,
        @CurrentUser('id') userId: string,
        @Body() UpdateThreadDto: UpdateThreadDto
    ) {
        return this.threadsService.updateThread(
            params.id,
            userId,
            UpdateThreadDto,
        );
    }

    // DELETE THREADS BY ID
    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    deleteThread(
        @Param() params: ThreadIdDto,
        @CurrentUser('id') userId: string,
    ) {
        return this.threadsService.deleteThread(
            params.id,
            userId,
        );
    }
}