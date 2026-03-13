import { Module } from '@nestjs/common';
import { AuthentificationController } from './authentification.controller';
import { JwtModule } from '@nestjs/jwt';
import { AuthentificationService } from './authentification.service';

@Module({
    controllers: [AuthentificationController],
    imports: [
        JwtModule.register({
            global: true,
            secret: process.env["JWT_SECRET_KEY"],
            signOptions: {
                expiresIn: '8h'
            }
        })
    ],
    providers:[AuthentificationService],
    exports:[AuthentificationService]
})
export class AuthentificationModule {}
