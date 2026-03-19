import { BadRequestException, Injectable } from '@nestjs/common';
import { PaginatorService } from '@src/paginator/paginator.service';
import { PrismaService } from '@src/prisma/prisma.service';
import { RibonColor } from 'generated/prisma/browser';

@Injectable()
export class RibonColorService {
    constructor(private prisma: PrismaService, private paginatorService: PaginatorService){

    }
    async createOrUpdateRibonColorService(args: {
        color: string, 
        name: string,
        id?: string
    }){
        const {color, name, id} = args
        if(!id && !(color && name)){
            throw new BadRequestException("when creating name and color must be provided.");
        }
        const createdRibonColor = await this.prisma.ribonColor.upsert({
            where: {
                id: id,
                deletedAt: null
            },
            create: {
                id: undefined,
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
    async getRibonColors(args: {page?: number, name?: string}){
        const {page, name} = args
       const paginate = await this.paginatorService.getSearchPaginator(); 
       const foundRibonColors = await paginate<RibonColor>(this.prisma,'RibonColor' , {
        page: page,
        searchValue: name,
        searchColumns: ['name']
       })
       return foundRibonColors;
    }

    async delete(args: {
        id: string
    }){
        const deleted = await this.prisma.ribonColor.update({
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
