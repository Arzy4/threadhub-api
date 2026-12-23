import { PrismaService } from './prisma/prisma.service.js';
export declare class AppService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getHello(): string;
    checkHealth(): Promise<{
        message: string;
        status: string;
        database: string;
        userCount: number;
        timestamp: string;
    }>;
}
