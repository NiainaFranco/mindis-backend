import { Body, Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { RibonColorSetService } from './ribon-color-set.service';
import { CreateRibonColorSetDto } from './dto/create-ribon-color-set.dto';
import { UpdateRibonColorSetDto } from './dto/update-ribon-color-set.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('ribon-color-set')
@UseGuards(AuthGuard('jwt'))
export class RibonColorSetController {
  constructor(private ribonColorSetService: RibonColorSetService) {}
  @Post('/create')
  async createRibonColorset(@Body() ribonColorSet: CreateRibonColorSetDto) {
    const createdRibonColorSet =
      await this.ribonColorSetService.createRibonColorSet({
        name: ribonColorSet.name,
        ribonColors: ribonColorSet.ribonColors,
      });
    return createdRibonColorSet;
  }
  @Patch('/update')
  async updateRibonColorset(@Body() ribonColorSet: UpdateRibonColorSetDto) {
    const updatedRibonColorSet =
      await this.ribonColorSetService.updateRibonColorSet({
        id: ribonColorSet.id,
        name: ribonColorSet.name,
        ribonColors: ribonColorSet.ribonColors,
      });
    return updatedRibonColorSet;
  }
  @Delete('/delete/:id')
  async flagRibonColorSetAsDeleted(@Param('id') id: string) {
    const deletedRibonColor =
      await this.ribonColorSetService.deleteRibonColorsSet({
        id: id,
      });
    return deletedRibonColor;
  }
  @Get('/get-all')
  async getRibonColorSets(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('perPage', new DefaultValuePipe(50), ParseIntPipe) perPage: number,
    @Query('name') name?: string,
  ) {
    const foundRibonColorSets = await this.ribonColorSetService.getRibonColorSets({
      page: page,
      name: name,
      perPage: perPage
    });
    return foundRibonColorSets;
  }
}
