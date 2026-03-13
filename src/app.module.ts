import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthentificationService } from './authentification/authentification.service';
import { AuthentificationModule } from './authentification/authentification.module';

@Module({
  imports: [AuthentificationModule],
  controllers: [AppController],
  providers: [AppService, AuthentificationService],
})
export class AppModule {}
