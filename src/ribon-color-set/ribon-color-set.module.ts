import { Module } from '@nestjs/common';
import { RibonColorSetController } from './ribon-color-set.controller';
import { RibonColorSetService } from './ribon-color-set.service';
import { PrismaService } from '@src/prisma/prisma.service';

@Module({
    controllers: [RibonColorSetController],
    providers: [RibonColorSetService, PrismaService]
})
export class RibonColorSetModule {}
