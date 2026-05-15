import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';
import { RibonColor } from 'generated/prisma/browser';

@Injectable()
export class RibonColorSetService {
  constructor(
    private prisma: PrismaService,
  ) {}
  async getRibonColorSets(args: { page: number;perPage: number; name?: string }) {
    const { page,perPage, name } = args;
    const foundRibonColorSet = await this.prisma.client.ribonColorSet.paginate({
      where: {
        name: {
          contains: name
        },
        deletedAt: null
      },
      include: {
        ribonColors: true
      }
    }).withPages({
      page: page,
      includePageCount: true,
      limit: perPage
    })

    return {
      data: foundRibonColorSet[0],
      meta: foundRibonColorSet[1]
    };
  }

  async deleteRibonColorsSet(args: { id: string }) {
    const { id } = args;
    const flagedAsDeletedRibonColorSet = this.prisma.client.ribonColorSet.update({
      where: {
        id: id,
      },
      data: {
        deletedAt: new Date(Date.now()),
      },
    });
    return flagedAsDeletedRibonColorSet;
  }

  async createRibonColorSet(args: { name: string; ribonColors: RibonColor[] }) {
    const { name, ribonColors } = args;
    const createdRibonColorSet = await this.prisma.client.ribonColorSet.create({
      data: {
        name: name,
        ribonColors: {
          connect: ribonColors.map((i) => {
            return {
              id: i.id,
              name: i.name,
              createdAt: i.createdAt,
              deletedAt: null,
            };
          }),
        },
      },
    });
    return createdRibonColorSet;
  }

  async updateRibonColorSet(args: {
    id: string;
    name: string;
    ribonColors: RibonColor[];
  }) {
    const { id, name, ribonColors } = args;
    const updatedRibonolorSet = await this.prisma.client.ribonColorSet.update({
      where: {
        id: id,
        deletedAt: null
      },
      data: {
        name: (name.length === 0 || name === undefined || name === null) ? undefined : name,
        ribonColors: {
          set: ribonColors.map((i) => {
            return {
              id: i.id,
              name: i.name,
              createdAt: i.createdAt,
              deletedAt: null,
            };
          }),
        },
      },
    });
    return updatedRibonolorSet;
  }
}
