import { IsDefined, IsNumber, IsString, IsUUID } from "class-validator"

export class CreateProductOrderDto {
    @IsNumber()
    @IsDefined()
    productNumber: number
    @IsString()
    @IsUUID()
    @IsDefined()
    productRibonColorPresentationId: string
}