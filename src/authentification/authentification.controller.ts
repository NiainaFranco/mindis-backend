import { Body, Controller, Get, NotFoundException, Post, Res } from '@nestjs/common';
import { AuthentificationService } from './authentification.service';
import { LoginUserDto } from './dto/login-user.dto';
import { type Response } from 'express';
import { ConfigService } from '@nestjs/config';

@Controller('authentification')
export class AuthentificationController {
    constructor(private authentificationService: AuthentificationService, private readonly configService: ConfigService ){

    }
    @Post("/login")
    async login(@Body() loginUserDto: LoginUserDto, @Res() res: Response){
        const JwtToken = this.authentificationService.login({
            email: loginUserDto.email,
            password: loginUserDto.password
        })
        if(!JwtToken){
            throw new NotFoundException("User not found")
        }
        res.cookie('jwt', JwtToken, {
          httpOnly: true,
          secure: this.configService.get('NODE_ENV') === 'PROD',
        //   sameSite: 'lax',
          maxAge: 3600000,
        });
    }
    @Get("/whoami")
    whoami(){
        
    }
    @Post("/logout")
    logout(){
        
    }
    @Post("/register")
    register(){
        
    }
}
