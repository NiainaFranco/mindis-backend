import { IsDefined, IsNumber, IsString } from "class-validator"

export class CreateProductDto {
   @IsString()
   description: string 
   @IsString()
   @IsDefined()
   name: string
   @IsNumber()
   @IsDefined()
   price: number 
}