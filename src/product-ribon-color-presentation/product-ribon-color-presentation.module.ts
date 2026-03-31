import { Module } from '@nestjs/common';
import { ProductRibonColorPresentationController } from './product-ribon-color-presentation.controller';
import { ProductRibonColorPresentationService } from './product-ribon-color-presentation.service';
import { PrismaService } from '@src/prisma/prisma.service';

@Module({
    controllers: [ProductRibonColorPresentationController],
    providers: [ProductRibonColorPresentationService, PrismaService]
})
export class ProductRibonColorPresentationModule {}
