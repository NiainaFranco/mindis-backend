import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthentificationService } from './authentification/authentification.service';
import { AuthentificationModule } from './authentification/authentification.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserService } from './user/user.service';
import { RibonColorService } from './ribon-color/ribon-color.service';
import { RibonColorController } from './ribon-color/ribon-color.controller';
import { RibonColorSetService } from './ribon-color-set/ribon-color-set.service';
import { RibonColorModule } from './ribon-color/ribon-color.module';
import { RibonColorSetController } from './ribon-color-set/ribon-color-set.controller';
import { RibonColorSetModule } from './ribon-color-set/ribon-color-set.module';
import { pagination } from 'prisma-extension-pagination';
import { ProductController } from './product/product.controller';
import { ProductService } from './product/product.service';
import { ProductModule } from './product/product.module';
import { ProductRibonColorPresentationController } from './product-ribon-color-presentation/product-ribon-color-presentation.controller';
import { ProductRibonColorPresentationService } from './product-ribon-color-presentation/product-ribon-color-presentation.service';
import { ProductRibonColorPresentationModule } from './product-ribon-color-presentation/product-ribon-color-presentation.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env`,
    }),
    AuthentificationModule,
    PrismaModule,
    RibonColorModule,
    RibonColorSetModule,
    ProductModule,
    ProductRibonColorPresentationModule,
  ],
  controllers: [AppController, RibonColorController, RibonColorSetController, ProductController, ProductRibonColorPresentationController],
  providers: [
    PrismaService,
    AppService,
    AuthentificationService,
    UserService,
    RibonColorService,
    RibonColorSetService,
    ProductService,
    ProductRibonColorPresentationService,
  ],
})
export class AppModule {}
