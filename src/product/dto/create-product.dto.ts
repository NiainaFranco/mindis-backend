import { Transform } from "class-transformer"
import { IsDefined, IsNumber, IsNumberString, IsString } from "class-validator"

export class CreateProductDto {
   @IsString()
   description: string 
   @IsString()
   @IsDefined()
   name: string
   @IsDefined()
   @Transform(({value})=>parseInt(value))
   price: number 
}