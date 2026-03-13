import { Role } from "generated/prisma/enums"

export class AuthentifiedUserDto{
    email: string
    role: Role
    id: string
}