import { Test, TestingModule } from '@nestjs/testing';
import { RibonColorController } from '../../src/ribon-color/ribon-color.controller';

describe('RibonColorController', () => {
  let controller: RibonColorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RibonColorController],
    }).compile();

    controller = module.get<RibonColorController>(RibonColorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
