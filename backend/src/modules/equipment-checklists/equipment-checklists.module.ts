import { Module } from '@nestjs/common';
import { EquipmentChecklistsService } from './equipment-checklists.service';
import { EquipmentChecklistsController } from './equipment-checklists.controller';
import { TemplatesService } from '../templates/templates.service';

@Module({
  controllers: [EquipmentChecklistsController],
  providers: [EquipmentChecklistsService, TemplatesService],
  exports: [EquipmentChecklistsService],
})
export class EquipmentChecklistsModule {}