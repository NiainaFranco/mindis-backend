import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';
import { CreateProductOrderDto } from '@src/product-order/dto/create-product-order.dto';
import { isContactValideFunction } from '@src/utils/validate-contact.util';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}
  async getOrders(args: { page: number; name: string; contact: string }) {
    const { name, page, contact } = args;
    const isValid = isContactValideFunction(contact);
    if (!isValid) {
      throw new BadRequestException(
        'contact must be standard numbers available in Madagascar.',
      );
    }
    const foundOrders = await this.prisma.client.order
      .paginate({
        where: {
          name: {
            contains: name,
          },
          contact: contact,
        },
      })
      .withPages({
        page: page,
      });
    return {
      data: foundOrders[0],
      meta: foundOrders[1],
    };
  }
  async getOrder(args: { id: string }) {
    return await this.prisma.client.order.findUnique({
      where: {
        id: args.id,
      },
      include: {
        products: {
          include: {
            productRibonColorPresentation: {
              include: {
                ribonColorSet: {
                  include: {
                    ribonColors: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }
  async flagOrderAsDelivered(args: { id: string, contact: string, name: string}) {
    return await this.prisma.client.order.update({
      where: {
        id: args.id,
        contact: args.contact,
        name: args.name,
        deletedAt: null,
        deliveredAt: null,
      },
      data: {
        deliveredAt: new Date(Date.now()),
      },
    });
  }
  async flagOrderAsDeleted(args: { id: string }) {
    return await this.prisma.client.order.update({
      where: {
        id: args.id,
        deletedAt: null,
      },
      data: {
        deletedAt: new Date(Date.now()),
      },
    });
  }
  async updateOrder(args: {
    id: string;
    contact?: string;
    location?: string;
    name?: string;
    dueDate?: Date;
  }) {
    const { id, contact, name, location, dueDate } = args;
    const updatedOrder = await this.prisma.client.order.update({
      where: {
        id: id,
        deletedAt: null,
      },
      data: {
        contact: contact,
        name: name,
        location: location,
        dueDate: dueDate,
      },
    });
    return updatedOrder;
  }
  async createOrder(args: {
    contact: string;
    location: string;
    name: string;
    dueDate?: Date;
    products: CreateProductOrderDto[];
  }) {
    const { contact, name, location, dueDate, products } = args;
    const createdOrder = await this.prisma.client.order.create({
      data: {
        contact: contact,
        name: name,
        location: location,
        dueDate: dueDate,
        products: {
          createMany: {
            data: products.map((product) => {
              return {
                productNumber: product.productNumber,
                productRibonColorPresentationId:
                  product.productRibonColorPresentationId,
              };
            }),
          },
        },
      },
    });
    return createdOrder;
  }
}
