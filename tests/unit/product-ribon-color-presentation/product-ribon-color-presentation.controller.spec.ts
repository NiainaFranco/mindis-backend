import { Test, TestingModule } from '@nestjs/testing';
import { ProductRibonColorPresentationController } from '../../../src/product-ribon-color-presentation/product-ribon-color-presentation.controller';

describe('ProductRibonColorPresentationController', () => {
  let controller: ProductRibonColorPresentationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductRibonColorPresentationController],
    }).compile();

    controller = module.get<ProductRibonColorPresentationController>(ProductRibonColorPresentationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
