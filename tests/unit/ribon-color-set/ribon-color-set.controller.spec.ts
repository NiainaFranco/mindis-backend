import { Test, TestingModule } from '@nestjs/testing';
import { RibonColorSetController } from '../../../src/ribon-color-set/ribon-color-set.controller';
import { RibonColorSetService } from '@src/ribon-color-set/ribon-color-set.service';
import { mockDeep } from 'jest-mock-extended';

describe('RibonColorSetController', () => {
  let controller: RibonColorSetController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RibonColorSetController],
      providers: [
        {
          provide: RibonColorSetService,
          useValue: mockDeep(),
        },
      ],
    }).compile();

    controller = module.get<RibonColorSetController>(RibonColorSetController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
