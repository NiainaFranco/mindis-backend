import { CreateRibonColorDto } from "@src/ribon-color/dto/create-ribon-color.dto"
import { RibonColor } from "generated/prisma/browser"

export class CreateRibonColorSetDto{
    name: string
    ribonColors: RibonColor[]
}