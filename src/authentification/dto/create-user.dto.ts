import { IsDefined, IsEmail, IsEnum, IsString } from "class-validator"
import { Role } from "generated/prisma/enums"

export class CreateUserDTO {
    @IsDefined()
    @IsString()
    @IsEmail()
    email: string

    @IsEnum(Role)
    role: Role

    @IsDefined()
    @IsString()
    password: string
}