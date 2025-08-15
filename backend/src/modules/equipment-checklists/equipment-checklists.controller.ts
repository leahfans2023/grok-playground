import { Body, Controller, Get, Header, Param, Post, Query, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { EquipmentChecklistsService } from './equipment-checklists.service';
import { CreateFromTemplateDto, ReplaceEquipmentChecklistItemsDto } from './equipment-checklists.dto';

@ApiTags('equipment-checklists')
@Controller('equipment-checklists')
export class EquipmentChecklistsController {
  constructor(private readonly service: EquipmentChecklistsService) {}

  @Get()
  list(@Query('q') q?: string, @Query('typeId') typeId?: string, @Query('equipmentId') equipmentId?: string) {
    return this.service.list({ q, typeId: typeId ? Number(typeId) : undefined, equipmentId: equipmentId ? Number(equipmentId) : undefined });
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.service.get(Number(id));
  }

  @Post('from-template')
  createFromTemplate(@Body() body: CreateFromTemplateDto) {
    return this.service.createFromTemplate(body);
  }

  @Post(':id/items')
  replaceItems(@Param('id') id: string, @Body() body: ReplaceEquipmentChecklistItemsDto) {
    return this.service.replaceItems(Number(id), body);
  }

  @Post(':id/publish')
  publish(@Param('id') id: string) {
    return this.service.publish(Number(id));
  }

  @Get(':id/print.pdf')
  @Header('Content-Type', 'application/pdf')
  async print(@Param('id') id: string, @Res() res: Response) {
    const bytes = await this.service.generatePdfBytes(Number(id));
    res.setHeader('Content-Disposition', `inline; filename=checklist-${id}.pdf`);
    res.end(Buffer.from(bytes));
  }

  @Post('print-jobs')
  @Header('Content-Type', 'application/pdf')
  async batchPrint(@Body() body: { checklistIds: number[] }, @Res() res: Response) {
    const bytes = await this.service.generateBatchPdfBytes(body.checklistIds || []);
    res.setHeader('Content-Disposition', 'inline; filename=checklists.pdf');
    res.end(Buffer.from(bytes));
  }
}