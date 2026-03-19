import { Test, TestingModule } from '@nestjs/testing';
import { RibonColorSetController } from '../../../src/ribon-color-set/ribon-color-set.controller';

describe('RibonColorSetController', () => {
  let controller: RibonColorSetController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RibonColorSetController],
    }).compile();

    controller = module.get<RibonColorSetController>(RibonColorSetController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
