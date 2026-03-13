import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from "bcrypt";
import { AuthentifiedUserDto} from './dto/authentified-user.dto';
import { Role } from 'generated/prisma/enums';
import { BCRYPT_SALT } from 'src/utils/usefull-variables.util';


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
        } as AuthentifiedUserDto) : null;
    }
    async whoami(args: {
        jwtToken: string
    }){
        const {jwtToken} = args
        const authentifiedUser = this.jwtService.verifyAsync<AuthentifiedUserDto>(jwtToken);
        return authentifiedUser;
    }
    logout(){

    }
    async register(args: {
        email: string,
        password: string,
        role?: Role
    }){
        const {email, password, role} = args
        const createdUser = await this.prisma.user.create({
            data: {
                email: email, 
                password: await bcrypt.hash(password, BCRYPT_SALT),
                role: role || "MANAGER"
            }
        })
        return createdUser;
    }
}
