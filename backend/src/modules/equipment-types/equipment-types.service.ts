import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common';
import { CreateEquipmentTypeDto, UpdateEquipmentTypeDto } from './equipment-types.dto';

@Injectable()
export class EquipmentTypesService {
	constructor(private readonly prisma: PrismaService) {}

	async create(data: CreateEquipmentTypeDto) {
		return this.prisma.equipmentType.create({ data });
	}

	async findAll(q?: string) {
		return this.prisma.equipmentType.findMany({
			where: q
				? { OR: [{ name: { contains: q } }, { code: { contains: q } }] }
				: undefined,
			orderBy: { id: 'desc' },
		});
	}

	async findOne(id: number) {
		const item = await this.prisma.equipmentType.findUnique({ where: { id } });
		if (!item) throw new NotFoundException('Equipment type not found');
		return item;
	}

	async update(id: number, data: UpdateEquipmentTypeDto) {
		await this.findOne(id);
		return this.prisma.equipmentType.update({ where: { id }, data });
	}

	async remove(id: number) {
		await this.findOne(id);
		await this.prisma.equipmentType.delete({ where: { id } });
		return { success: true };
	}
}