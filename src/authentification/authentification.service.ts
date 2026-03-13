import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from "bcrypt";
import { AuthentifiedUserDTO } from './dto/authentified-user.dto';


@Injectable()
export class AuthentificationService {
    constructor(private prisma: PrismaService, private jwtService: JwtService){

    }
    
    async login(args: {email: string, password:string}){
        const {email, password} = args
        const user = await this.prisma.user.findUnique({
            where: {
                email: email,
            }
        })
        if(!user){
            return null;
        }
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        return isPasswordCorrect ? await this.jwtService.signAsync({
            email: user.email,
            id: user.id,
            role: user.role
        } as AuthentifiedUserDTO) : null;
    }
    async whoami(args: {
        jwtToken: string
    }){
        const {jwtToken} = args
        const authentifiedUser = this.jwtService.verifyAsync<AuthentifiedUserDTO>(jwtToken);
        return authentifiedUser;
    }
    logout(){

    }
    register(){
        
    }
}
