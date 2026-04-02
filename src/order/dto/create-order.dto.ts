import { CreateProductOrderDto } from "@src/product-order/dto/create-product-order.dto"
import { IsContactValide } from "@src/utils/validate-contact.util"
import { Type } from "class-transformer"
import { IsDate, IsDefined, IsString } from "class-validator"

export class CreateOrderDto{
   @IsString()
   @IsDefined()
   @IsContactValide()
   contact: string 
   @IsString()
   @IsDefined()
   location: string
   @IsString()
   @IsDefined()
   name: string
   @IsDate()
   @Type(()=>Date)
   dueDate?: Date
   @IsDefined()
   products: CreateProductOrderDto[]
}