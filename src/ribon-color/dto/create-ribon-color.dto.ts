import { IsDefined, IsString, Matches } from "class-validator"

export class CreateRibonColorDto {
    @IsString()
    id?: string
    @IsString()
    @IsDefined()
    name: string
    @IsDefined()
    @IsString()
    @Matches('/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/', "must be a hexadecimal color code")
    color: string
}