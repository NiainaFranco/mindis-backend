import { Body, Controller, Post } from '@nestjs/common';
import { RibonColorService } from './ribon-color.service';
import { RibonColorDto } from '@src/authentification/dto/ribon-color.dto';

@Controller('ribon-color')
export class RibonColorController {
    constructor(private ribonColorService: RibonColorService){

    }
    @Post("/create-or-update")
    async createOrUpdateRibonColor(@Body() ribonColor: RibonColorDto){
        const crupdatedRibonColor = await this.ribonColorService.createOrUpdateRibonColorService({
            name: ribonColor.name,
            color: ribonColor.color,
            id: ribonColor.id
        })
        return crupdatedRibonColor;
    }
}
