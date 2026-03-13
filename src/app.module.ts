import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthentificationService } from './authentification/authentification.service';
import { AuthentificationModule } from './authentification/authentification.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV}`
    }),
    AuthentificationModule
  ],
  controllers: [AppController],
  providers: [AppService, AuthentificationService],
})
export class AppModule {}
