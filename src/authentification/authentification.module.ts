import { Module } from '@nestjs/common';
import { AuthentificationController } from './authentification.controller';

@Module({
    controllers: [AuthentificationController]
})
export class AuthentificationModule {}
