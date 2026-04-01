import { Test, TestingModule } from '@nestjs/testing';
import { ProductRibonColorPresentationService } from '../../../src/product-ribon-color-presentation/product-ribon-color-presentation.service';

describe('ProductRibonColorPresentationService', () => {
  let service: ProductRibonColorPresentationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductRibonColorPresentationService],
    }).compile();

    service = module.get<ProductRibonColorPresentationService>(ProductRibonColorPresentationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
