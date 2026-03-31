import { Body, Controller, FileTypeValidator, MaxFileSizeValidator, ParseFilePipe, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { File } from 'buffer';
import { CreateProductRibonColorPresentationDto } from './dto/create-product-ribon-color-presentation.dto';

@Controller('product-ribon-color-presentation')
export class ProductRibonColorPresentationController {
  @Post('/create')
  @UseInterceptors(FileInterceptor('image'))
  createRibonColorPresentationController(
    @Body() ribonColorPresentation: CreateProductRibonColorPresentationDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 2 }), // 2MB
          new FileTypeValidator({ fileType: 'image/jpeg' }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return file.originalname; 
  }
}
