import { ParseFilePipe } from "@nestjs/common"
import { IsDefined, IsString } from "class-validator"

export class UpdateProductRibonColorPresentationDto {
    @IsString()
    @IsDefined()
    id: string
    @IsDefined()
    @IsString()
    productColorSetId: string
}