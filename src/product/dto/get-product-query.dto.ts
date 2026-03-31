import { PagerDto } from "@src/utils/dto/pager.dto";
import { IsBoolean, IsString } from "class-validator";

export class GetProductQueryDto extends PagerDto {
    @IsString()
    name: string
    @IsBoolean()
    simplified: boolean = true
}