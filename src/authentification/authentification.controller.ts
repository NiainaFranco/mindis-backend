import { Controller, Get, Post } from '@nestjs/common';

@Controller('authentification')
export class AuthentificationController {
    @Post("/login")
    login(){
        
    }
    @Get("/whoami")
    whoami(){
        
    }
    @Post("/logout")
    logout(){
        
    }
}
