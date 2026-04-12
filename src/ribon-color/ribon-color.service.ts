import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';

@Injectable()
export class RibonColorService {
  constructor(private prisma: PrismaService) {}
  async createOrUpdateRibonColorService(args: {
    color: string;
    name: string;
    id?: string;
  }) {
    const { color, name, id } = args;
    if (!id && !(color && name)) {
      throw new BadRequestException(
        'when creating name and color must be provided.',
      );
    }
    const createdRibonColor = await this.prisma.client.ribonColor.upsert({
      where: {
        id: id || '',
        deletedAt: null,
      },
      create: {
        id: undefined,
        color: color,
        name: name,
      },
      update: {
        color: color,
        name: name,
      },
    });
    return createdRibonColor;
  }
  async getRibonColors(args: { page?: number;perPage: number; name?: string }) {
    const { page, name, perPage } = args;
    const foundRibonColors = await this.prisma.client.ribonColor
      .paginate({
        where: {
          name: {
            contains: name,
          },
          deletedAt: null
        },

      })
      .withPages({
        page: page,
        includePageCount: true,
        limit: perPage
      });
    return {
      data: foundRibonColors[0],
      meta: foundRibonColors[1],
    };
  }

  async delete(args: { id: string }) {
    const deleted = await this.prisma.client.ribonColor.update({
      where: {
        id: args.id,
      },
      data: {
        deletedAt: new Date(Date.now()),
      },
    });
    return deleted;
  }
}
