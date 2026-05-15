import { Body, Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';
import { RibonColorService } from './ribon-color.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateRibonColorDto } from './dto/create-ribon-color.dto';

@Controller('ribon-color')
@UseGuards(AuthGuard('jwt'))
export class RibonColorController {
    constructor(private ribonColorService: RibonColorService){

    }
    @Post("/create-or-update")
    async createOrUpdateRibonColor(@Body() ribonColor: CreateRibonColorDto){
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
        @Query('perPage', new DefaultValuePipe(50), ParseIntPipe) perPage: number,
        @Query('name') name?: string
    ){
        const foundRibonColors = this.ribonColorService.getRibonColors({
            page: page || 1,
            name: name,
            perPage: perPage
        })
        return foundRibonColors;
    }
}
