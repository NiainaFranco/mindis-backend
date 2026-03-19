import { RibonColor } from "generated/prisma/browser"

export class UpdateRibonColorSetDto{
    id: string
    name: string
    ribonColors: RibonColor[]
}