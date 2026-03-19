import { Test, TestingModule } from '@nestjs/testing';
import { RibonColorSetService } from '../../../src/ribon-color-set/ribon-color-set.service';
import { PrismaService } from '@src/prisma/prisma.service';
import { mockDeep } from 'jest-mock-extended';
import { PaginatorService } from '@src/paginator/paginator.service';

describe('RibonColorSetService', () => {
  let service: RibonColorSetService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RibonColorSetService, {
        provide: PrismaService,
        useValue: mockDeep()
      },{
        provide: PaginatorService,
        useValue: mockDeep()
      }],
    }).compile();

    service = module.get<RibonColorSetService>(RibonColorSetService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
