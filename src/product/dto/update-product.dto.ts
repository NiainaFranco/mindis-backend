import { IsDefined, IsNumber, IsString } from "class-validator"

export class UpdateProductDto {
   @IsDefined()
   @IsString()
   id: string
   @IsString()
   description: string 
   @IsString()
   name: string
   @IsNumber()
   price: number 
}