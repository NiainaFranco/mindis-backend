import { Body, Controller, Get, HttpException, NotFoundException, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthentificationService } from './authentification.service';
import { type Request, type Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { CreateUserDTO } from './dto/create-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthentificationController {
    constructor(private authentificationService: AuthentificationService, private readonly configService: ConfigService, private jwtService:JwtService){ }
    
    @UseGuards(AuthGuard('local'))
    @Post("/login")
    async login(@Req() req: Request, @Res() res: Response){
        const user = req.user;
        if(!user){
            throw new NotFoundException("user not found");
        }
        const jwtToken = this.jwtService.sign(user, {secret: this.configService.get("JWT_SECRET_KEY")})
        res.cookie('jwt', jwtToken, {
          httpOnly: true,
        //   secure: this.configService.get('NODE_ENV') === 'PROD',
        //   sameSite: 'lax',
        //   maxAge: 3600000,
        });
        return res.status(200).json({message: "login success"});
    }
    @UseGuards(AuthGuard('jwt'))
    @Get("/whoami")
    whoami(@Req() req: Request){
        const authenticatedUser = req.user;
        if(!authenticatedUser){
            throw new NotFoundException("JWT not valid or expired")
        }
        return authenticatedUser;
    }
    @Post("/logout")
    logout(){
        
    }
    // @UseGuards(AuthGuard('jwt'))
    @Post("/register")
    async register(@Body() createUserDTO: CreateUserDTO){
        const createdUser = await this.authentificationService.register(createUserDTO)
        if(!createdUser){
            throw new HttpException("could not create user, if this error occurs often, check on the devs.", 500)
        }
        return {message: "user created"};
    }
}
