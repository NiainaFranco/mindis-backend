import { Module } from '@nestjs/common';
import { AuthentificationController } from './authentification.controller';
import { JwtModule } from '@nestjs/jwt';
import { AuthentificationService } from './authentification.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LocalStrategy } from './strategies/local.strategy';
import { JWTStrategy } from './strategies/jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { UserService } from '@src/user/user.service';


@Module({
    controllers: [AuthentificationController],
    imports: [
        JwtModule.register({
            global: true,
            signOptions: {
                expiresIn: '60m'
            }
        }),
        PrismaModule,
        PassportModule,
    ],
    providers:[AuthentificationService, LocalStrategy, JWTStrategy, UserService],
    exports:[AuthentificationService, LocalStrategy, JWTStrategy]
})
export class AuthentificationModule {}
