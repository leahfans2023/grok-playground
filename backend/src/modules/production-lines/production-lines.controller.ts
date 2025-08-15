import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProductionLinesService } from './production-lines.service';
import { CreateProductionLineDto, UpdateProductionLineDto } from './production-lines.dto';

@ApiTags('production-lines')
@Controller('production-lines')
export class ProductionLinesController {
  constructor(private readonly service: ProductionLinesService) {}

  @Post()
  create(@Body() body: CreateProductionLineDto) {
    return this.service.create(body);
  }

  @Get()
  findAll(@Query('areaId') areaId?: string, @Query('q') q?: string) {
    return this.service.findAll(areaId ? Number(areaId) : undefined, q);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateProductionLineDto) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}