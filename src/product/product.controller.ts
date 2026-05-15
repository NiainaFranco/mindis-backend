import { Body, Controller, DefaultValuePipe, Delete, FileTypeValidator, Get, MaxFileSizeValidator, Param, ParseFilePipe, ParseIntPipe, Patch, Post, Query, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProductService } from './product.service';
import { UpdateProductDto } from './dto/update-product.dto';
import { GetProductQueryDto } from './dto/get-product-query.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('product')
@UseGuards(AuthGuard('jwt'))
export class ProductController {
  constructor(private productService: ProductService) {}
  @Post('/create')
  @UseInterceptors(FileInterceptor('thumbnail'))
  async createProduct(
    @Body() product: CreateProductDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 2 }), // 2MB
          new FileTypeValidator({ fileType: 'image/jpeg' }),
        ],
      }),
    )
    thumbnail: Express.Multer.File,
  ) {
    const toReturn = await this.productService.createProduct({
      description: product.description,
      name: product.name,
      price: product.price,
      thumbnail: thumbnail,
    });
    return toReturn;
  }

  @Patch('/update')
  @UseInterceptors(FileInterceptor('thumbnail'))
  async updateProduct(
    @Body() product: UpdateProductDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 2 }), // 2MB
          new FileTypeValidator({ fileType: 'image/jpeg' }),
        ],
      }),
    )
    thumbnail: Express.Multer.File,
  ) {
    const toReturn = await this.productService.updateProduct({
      id: product.id,
      description: product.description,
      name: product.name,
      price: product.price,
      thumbnail: thumbnail,
    });
    return toReturn;
  }

  @Get('/get-all')
  async getProducts(@Query() query: GetProductQueryDto) {
    return await this.productService.getProducts({
      name: query.name,
      page: query.page,
      perPage: query.perPage,
      simplified: query.simplified,
    });
  }

  @Get('/get-one/:id')
  async getProduct(@Param('id') id: string) {
    return await this.productService.getProduct({
      id: id,
    });
  }

  @Delete('/delete/:id')
  async deleteProduct(@Param('id') id: string) {
    const deleted = await this.productService.flagProductAsDeleted({
      id: id,
    });
    return {
      message: deleted.name + ' was deleted successfully.',
    };
  }
}
