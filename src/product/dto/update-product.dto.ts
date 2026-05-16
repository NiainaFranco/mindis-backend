import { Transform } from "class-transformer"
import { IsDefined, IsNumber, IsNumberString, IsString } from "class-validator"

export class UpdateProductDto {
   @IsDefined()
   @IsString()
   id: string
   @IsString()
   description: string 
   @IsString()
   name: string
   @Transform(({value})=>parseInt(value))
   price: number 
}