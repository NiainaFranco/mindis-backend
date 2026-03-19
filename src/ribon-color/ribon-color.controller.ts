import { Body, Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';
import { RibonColorService } from './ribon-color.service';
import { RibonColorDto } from './dto/ribon-color.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('ribon-color')
@UseGuards(AuthGuard('jwt'))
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
    @Delete("/delete/:id")
    async flagRibonColorAsDeleted(@Param('id') id: string){
        const flagedAsDeletedRibonColor = this.ribonColorService.delete({
            id:id
        })
        return flagedAsDeletedRibonColor;
    }
    @Get("/get-all")
    async getRibonColors(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('name') name?: string
    ){
        const foundRibonColors = this.ribonColorService.getRibonColors({
            page: page,
            name: name
        })
        return foundRibonColors;
    }
}
