import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EquipmentsService } from './equipments.service';
import { CreateEquipmentDto, UpdateEquipmentDto } from './equipments.dto';

@ApiTags('equipments')
@Controller('equipments')
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Post()
  create(@Body() body: CreateEquipmentDto) {
    return this.service.create(body);
  }

  @Get()
  findAll(
    @Query('typeId') typeId?: string,
    @Query('areaId') areaId?: string,
    @Query('lineId') lineId?: string,
    @Query('q') q?: string,
  ) {
    return this.service.findAll({
      typeId: typeId ? Number(typeId) : undefined,
      areaId: areaId ? Number(areaId) : undefined,
      lineId: lineId ? Number(lineId) : undefined,
      q,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateEquipmentDto) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}