import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';

@Injectable()
export class ProductRibonColorPresentationService {
    constructor(private prisma: PrismaService){

    }
    //image should be handled by a file server and the url is sent to the database
    async createProductRibonColorPresentation(args: {
        productId: string,
        ribonColorSetId: string,
        image: Express.Multer.File
    }){
        const { productId, ribonColorSetId } = args
        const createdProductRibonColorPresentation = this.prisma.client.productRibonColorPresentation.create({
            data: {
                ribonColorSetId: ribonColorSetId,
                productId: productId
            }
        })
        return createdProductRibonColorPresentation;
        
    }
}
