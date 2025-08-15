import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AreasService } from './areas.service';
import { CreateAreaDto, UpdateAreaDto } from './areas.dto';

@ApiTags('areas')
@Controller('areas')
export class AreasController {
  constructor(private readonly service: AreasService) {}

  @Post()
  create(@Body() body: CreateAreaDto) {
    return this.service.create(body);
  }

  @Get()
  findAll(@Query('parentId') parentId?: string) {
    return this.service.findAll(parentId ? Number(parentId) : undefined);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateAreaDto) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}