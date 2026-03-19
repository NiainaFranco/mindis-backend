import { Module } from '@nestjs/common';
import { RibonColorController } from './ribon-color.controller';

@Module({
    controllers: [RibonColorController]
})
export class RibonColorModule {}
