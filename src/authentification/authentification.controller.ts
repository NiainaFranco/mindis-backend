import { BadRequestException, Body, Controller, Get, HttpException, NotFoundException, Post, Req, Res } from '@nestjs/common';
import { AuthentificationService } from './authentification.service';
import { LoginUserDto } from './dto/login-user.dto';
import { type Request, type Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { CreateUserDTO } from './dto/create-user.dto';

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
            throw new NotFoundException("User not found.")
        }
        res.cookie('jwt', JwtToken, {
          httpOnly: true,
          secure: this.configService.get('NODE_ENV') === 'PROD',
        //   sameSite: 'lax',
          maxAge: 3600000,
        });
        return {message: "login success"}
    }
    @Get("/whoami")
    whoami(@Req() req: Request){
        const jwtToken = req.cookies['jwt'];
        if(!jwtToken){
            throw new BadRequestException("jwt token not provided, try login in.")
        }
        const authentifiedUser = this.authentificationService.whoami(jwtToken)
        if(!authentifiedUser){
            throw new NotFoundException("JWT not valid or expired")
        }
        return authentifiedUser;
    }
    @Post("/logout")
    logout(){
        
    }
    @Post("/register")
    register(@Body() createUserDTO: CreateUserDTO){
        const createdUser = this.authentificationService.register(createUserDTO)
        if(!createdUser){
            throw new HttpException("could not create user, if this error occurs often, check on the devs.", 500)
        }
        return createdUser;
    }
}
