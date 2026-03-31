import { Injectable } from '@nestjs/common';
import { Role } from 'generated/prisma/enums';
import { PrismaService } from 'src/prisma/prisma.service';
import { BCRYPT_SALT } from 'src/utils/usefull-variables.util';
import bcrypt from "bcrypt";

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService){
        
    }
    async getUserByEmail(email: string){
        return await this.prisma.client.user.findUnique({
            where: {
                email: email
            }
        })
    }
    async getUserById(id: string){
        return await this.prisma.client.user.findUnique({
            where: {
                id:id 
            }
        })
    }
    async createUser(args: {
        email: string, password: string, role?: Role 
    }){
        const { email, password, role} = args
        const cryptedPassword = await bcrypt.hash(password, BCRYPT_SALT);
        const createdUser = await this.prisma.client.user.create({
          data: {
            email: email,
            password: cryptedPassword,
            role: role || 'MANAGER',
          },
        });
        return createdUser;
    }
}
