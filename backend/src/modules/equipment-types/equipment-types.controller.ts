import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EquipmentTypesService } from './equipment-types.service';
import { CreateEquipmentTypeDto, UpdateEquipmentTypeDto } from './equipment-types.dto';

@ApiTags('equipment-types')
@Controller('equipment-types')
export class EquipmentTypesController {
	constructor(private readonly service: EquipmentTypesService) {}

	@Post()
	create(@Body() body: CreateEquipmentTypeDto) {
		return this.service.create(body);
	}

	@Get()
	findAll(@Query('q') q?: string) {
		return this.service.findAll(q);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.service.findOne(Number(id));
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() body: UpdateEquipmentTypeDto) {
		return this.service.update(Number(id), body);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.service.remove(Number(id));
	}
}