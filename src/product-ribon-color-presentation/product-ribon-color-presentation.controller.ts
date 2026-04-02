import {
  Body,
  Controller,
  Delete,
  FileTypeValidator,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateProductRibonColorPresentationDto } from './dto/create-product-ribon-color-presentation.dto';
import { ProductRibonColorPresentationService } from './product-ribon-color-presentation.service';
import { UpdateProductRibonColorPresentationDto } from './dto/update-product-ribon-color-presentation.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('product-ribon-color-presentation')
@UseGuards(AuthGuard('jwt'))
export class ProductRibonColorPresentationController {
  constructor(
    private productRibonColorPresentationService: ProductRibonColorPresentationService,
  ) {}
  @Post('/create')
  @UseInterceptors(FileInterceptor('image'))
  async createProductRibonColorPresentation(
    @Body() ribonColorPresentation: CreateProductRibonColorPresentationDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 2 }), // 2MB
          new FileTypeValidator({ fileType: 'image/jpeg' }),
        ],
      }),
    )
    image: Express.Multer.File,
  ) {
    const toReturn =
      await this.productRibonColorPresentationService.createProductRibonColorPresentation(
        {
          productId: ribonColorPresentation.productId,
          ribonColorSetId: ribonColorPresentation.productColorSetId,
          image: image,
        },
      );
    return toReturn;
  }
  
  @Delete("/delete/:id")
  async deleteProductRibonColorPresentation(
    @Param("id") id: string
  ){
    return await this.deleteProductRibonColorPresentation(id);
  }

  @Patch('/update')
  @UseInterceptors(FileInterceptor('image'))
  async updateProductRibonColorPresentation(
    @Body() ribonColorPresentation: UpdateProductRibonColorPresentationDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 2 }), // 2MB
          new FileTypeValidator({ fileType: 'image/jpeg' }),
        ],
      }),
    )
    image: Express.Multer.File,
  ) {
    const toReturn =
      await this.productRibonColorPresentationService.updateProductRibonColorPresentation(
        {
          id: ribonColorPresentation.id,
          ribonColorSetId: ribonColorPresentation.productColorSetId,
          image: image,
        },
      );
    return toReturn;
  }
}
