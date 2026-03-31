import { ParseFilePipe } from "@nestjs/common"
import { IsDefined, IsString } from "class-validator"

export class CreateProductRibonColorPresentationDto {
    @IsString()
    @IsDefined()
    productId: string
    @IsDefined()
    @IsString()
    productColorSetId: string
}