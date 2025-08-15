import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TemplatesService } from './templates.service';
import { CreateTemplateDto, ReplaceTemplateItemsDto } from './templates.dto';

@ApiTags('templates')
@Controller('templates')
export class TemplatesController {
  constructor(private readonly service: TemplatesService) {}

  @Post()
  create(@Body() body: CreateTemplateDto) {
    return this.service.create(body);
  }

  @Get()
  list(@Query('typeId') typeId?: string) {
    return this.service.list(typeId ? Number(typeId) : undefined);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.service.get(Number(id));
  }

  @Post(':id/items')
  replaceItems(@Param('id') id: string, @Body() body: ReplaceTemplateItemsDto) {
    return this.service.replaceItems(Number(id), body);
  }

  @Post(':id/publish')
  publish(@Param('id') id: string) {
    return this.service.publish(Number(id));
  }
}