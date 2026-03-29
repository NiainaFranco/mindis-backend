import { Test, TestingModule } from '@nestjs/testing';
import { RibonColorController } from '../../src/ribon-color/ribon-color.controller';
import { RibonColorService } from '@src/ribon-color/ribon-color.service';
import { PrismaService } from '@src/prisma/prisma.service';
import { mockDeep } from 'jest-mock-extended';

describe('RibonColorController', () => {
  let controller: RibonColorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RibonColorController],
      providers: [{provide: RibonColorService, useValue: mockDeep()}]
    }).compile();

    controller = module.get<RibonColorController>(RibonColorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
