import { IsDefined, IsOptional, IsString, IsUUID } from "class-validator"

export class CreateRibonColorDto {
    @IsUUID()
    @IsString()
    @IsOptional()
    id?: string
    @IsString()
    @IsDefined()
    name: string
    @IsDefined()
    @IsString()
    // @Matches('/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/g', "must be a hexadecimal color code")
    color: string
}