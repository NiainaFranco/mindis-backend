import { IsDefined, IsNumber } from "class-validator";

export class PagerDto{
    @IsDefined()
    @IsNumber()
    page: number = 1
}