import { IsDefined, IsNumber, IsOptional } from "class-validator";

export class PagerDto{
    @IsDefined()
    @IsNumber()
    page: number = 1
    @IsOptional()
    @IsNumber()
    perPage: number = 10
}