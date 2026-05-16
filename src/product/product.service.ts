import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}
  //thumbnail will be handled by a file server when the complete architecture is done
  async createProduct(args: {
    description: string;
    name: string;
    price: number;
    thumbnail: Express.Multer.File;
  }) {
    const { description, name, price } = args;
    console.log(price)
    return await this.prisma.client.product.create({
      data: {
        description: description,
        name: name,
        price: price
      },
    });
  }
  
  async flagProductAsDeleted(args: {
    id: string
  }){
      return await this.prisma.client.product.update({
        where: {
            id: args.id
        },
        data: {
            deletedAt: new Date(Date.now())
        }
      })
  }
  
  async getProduct(args: {
    id: string
  }){
      const {id} = args
    return await this.prisma.client.product.findUnique({
      where: {
        id: id,
      },
      include: {
        productRibonColorPresentations: {
          include: {
            ribonColorSet: {
              include: {
                ribonColors: true,
              },
            },
          },
        },
      },
    });
  }
  
  async getProducts(args: {
    simplified? : boolean,
    page: number,
    perPage: number,
    name: string
  }){
    const { name, page, simplified, perPage } = args;
    const paginatedProducts = await this.prisma.client.product
      .paginate({
        where: {
          name: {
            contains: name,
          },
        },
        include: {
          productRibonColorPresentations: !simplified,
        },
      })
      .withPages({
        page: page,
        limit: perPage
      });
    return {
      data: paginatedProducts[0],
      meta: paginatedProducts[1],
    };
  }
  
  async updateProduct(args: {
    id: string,
    description: string;
    name: string;
    price: number;
    thumbnail: Express.Multer.File;
  }) {
    const { description, name, price, id } = args;
    return await this.prisma.client.product.update({
      where: {
        id: id,
        deletedAt: null,
      },
      data: {
        description: description,
        name: name,
        price: price,
      },
    });
  }
}
