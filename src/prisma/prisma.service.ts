import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { prismaClientInstanceWithPagination } from '@src/utils/prisma-extended-type.util';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  public readonly client = prismaClientInstanceWithPagination;
  async onModuleInit() {
    await this.client.$connect();
  }

  async onModuleDestroy() {
    await this.client.$disconnect();
  }
}
