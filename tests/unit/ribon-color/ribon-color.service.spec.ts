import { Test, TestingModule } from '@nestjs/testing';
import { RibonColorService } from '../../../src/ribon-color/ribon-color.service';
import { PrismaService } from '@src/prisma/prisma.service';
import { mockDeep } from 'jest-mock-extended';
import { RibonColor } from 'generated/prisma/browser';
import { PaginatorService } from '@src/paginator/paginator.service';

describe('RibonColorService', () => {
  let service: RibonColorService;
  let prismaService: PrismaService;
  let searchPaginatorFunction: jest.Mock = jest.fn();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RibonColorService, 
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>()
        },
        PaginatorService
      ],
    }).compile();

    service = module.get<RibonColorService>(RibonColorService);
    prismaService = module.get<PrismaService>(PrismaService);
    const paginator = module.get<PaginatorService>(PaginatorService);
    paginator.setSearchPaginator(searchPaginatorFunction)
    prismaService.ribonColor.update = jest.fn().mockImplementation(async (args: {
            where: {
                id: string
            },
            data: {
                deletedAt:Date
            }
        })=>
    {
      if(args.where.id === "id"){
        return {
          name: "deletedColor",
          color: "#fefefe",
          id: "id",
          deletedAt: args.data.deletedAt
        }
      }
    })
    prismaService.ribonColor.upsert = jest.fn().mockImplementation(
      async (args: {
        where: {
          id: string
          deletedAt: null | string
        },
        create: {
          name: string,
          color: string
        },
        update: {
          name: string,
          color: string
        }
      }) => {
        if (args.where.id === 'id') {
          return {
            name: args.update.name,
            color: args.update.color,
            id: args.where.id,
          };
        }
        return {
          name: args.create.name,
          color: args.create.color,
          id: 'new id',
        };
      },
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  it('should find a list of ribon color', async ()=>{
    await service.getRibonColors({
      page: 1,
      name: "something"
    })
    expect(searchPaginatorFunction).toHaveBeenCalledWith(prismaService, 'RibonColor', {
      page: 1,
      searchValue: "something",
      searchColumns: ["name"]
    })
  })
  
  it('should update a ribon color', async ()=>{
    const ribonColor = {
      name: "my-color",
      color: "#fefefe",
      id: "id"
    }
    const actual = await service.createOrUpdateRibonColorService(ribonColor);
    expect(prismaService.ribonColor.upsert).toHaveBeenCalledWith({
      where: {
        id: ribonColor.id,
        deletedAt: null
      },
      create: {
        name: ribonColor.name,
        color: ribonColor.color,
      },
      update: {
        name: ribonColor.name,
        color: ribonColor.color,
      },
    });
    expect(actual).toEqual({
      name: ribonColor.name,
      color: ribonColor.color,
      id: "id"
    });
  })

  it('should flag a ribon color as deleted', async ()=>{
    const ribonToDeleteId = "id"
    const actual = await service.delete({
      id: ribonToDeleteId,
    });
    expect(prismaService.ribonColor.update).toHaveBeenCalledWith({
      where: {
        id: ribonToDeleteId,
      },
      data: {
        deletedAt: actual.deletedAt,
      },
    });
    expect(actual).toEqual({
      name: "deletedColor",
      color: "#fefefe",
      id: "id",
      deletedAt: actual.deletedAt
    })
  })
  
  it('should create a new ribon color', async ()=>{
    const ribonColor = {
      name: "my-color",
      color: "#fefefe"
    }
    const actual = await service.createOrUpdateRibonColorService(ribonColor);
    expect(prismaService.ribonColor.upsert).toHaveBeenCalledWith({
      where: {
        id: undefined,
        deletedAt: null
      },
      create: {
        name: ribonColor.name,
        color: ribonColor.color,
      },
      update: {
        name: ribonColor.name,
        color: ribonColor.color,
      },
    });
    expect(actual).toEqual({
      name: ribonColor.name,
      color: ribonColor.color,
      id: "new id"
    });
  })
});
