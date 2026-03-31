import { Module } from '@nestjs/common';
import { RibonColorController } from './ribon-color.controller';
import { RibonColorService } from './ribon-color.service';
import { PrismaService } from '@src/prisma/prisma.service';

@Module({
    controllers: [RibonColorController],
    providers: [RibonColorService, PrismaService]
})
export class RibonColorModule {}
