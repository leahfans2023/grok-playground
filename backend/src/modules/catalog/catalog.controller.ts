import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CatalogService } from './catalog.service';
import { CreateCatalogItemDto, UpdateCatalogItemDto } from './catalog.dto';

@ApiTags('catalog-items')
@Controller('catalog-items')
export class CatalogController {
  constructor(private readonly service: CatalogService) {}

  @Post()
  create(@Body() body: CreateCatalogItemDto) {
    return this.service.create(body);
  }

  @Get()
  findAll(@Query('part') part?: string, @Query('q') q?: string) {
    return this.service.findAll(part, q);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateCatalogItemDto) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}