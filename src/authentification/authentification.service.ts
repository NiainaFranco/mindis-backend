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
    
    async verifyUser(args: {email: string, password:string}){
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
        return isPasswordCorrect ? user : null;
    }
    async whoami(args: {
        decodedJwt: AuthentifiedUserDto
    }) {
        const {decodedJwt} = args
        const foundUser = await this.prisma.user.count({
            where: {
                id: decodedJwt.id
            }
        });
        return foundUser === 1 ? decodedJwt : null; 
    }
    logout(){

    }
    async register(args: {
        email: string,
        password: string,
        role?: Role
    }){
        const {email, password, role} = args
        const cryptedPassword = await bcrypt.hash(password, BCRYPT_SALT);
        console.log(cryptedPassword)
        const createdUser = await this.prisma.user.create({
            data: {
                email: email, 
                password: cryptedPassword,
                role: role || "MANAGER"
            }
        })
        return createdUser;
    }
}
