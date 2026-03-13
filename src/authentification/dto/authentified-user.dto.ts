import { Role } from "generated/prisma/enums"

export class AuthentifiedUserDTO {
    email: string
    role: Role
    id: string
}