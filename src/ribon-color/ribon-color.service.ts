import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';

@Injectable()
export class RibonColorService {
    constructor(private prisma: PrismaService){

    }
    async createOrUpdateRibonColorService(args: {
        color: string, 
        name: string,
        id?: string
    }){
        const {color, name, id} = args
        const createdRibonColor = await this.prisma.ribonColor.upsert({
            where: {
                id: id,
                deletedAt: null
            },
            create: {
                color: color,
                name: name
            },
            update: {
                color: color,
                name: name
            }
        })
        return createdRibonColor;
    }
    async getRibonColors(){
        
    }
    async delete(args: {
        id: string
    }){
        const deleted = this.prisma.ribonColor.update({
            where: {
                id: args.id
            },
            data: {
                deletedAt: new Date(Date.now())
            }
        })
        return deleted;
    }
}
