import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common';
import { CreateEquipmentDto, UpdateEquipmentDto } from './equipments.dto';

@Injectable()
export class EquipmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateEquipmentDto) {
    return this.prisma.equipment.create({ data });
  }

  async findAll(filter: { typeId?: number; areaId?: number; lineId?: number; q?: string }) {
    const { typeId, areaId, lineId, q } = filter;
    return this.prisma.equipment.findMany({
      where: {
        AND: [
          typeId ? { typeId } : {},
          areaId ? { areaId } : {},
          lineId ? { lineId } : {},
          q ? { OR: [{ name: { contains: q } }, { code: { contains: q } }] } : {},
        ],
      },
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.equipment.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Equipment not found');
    return item;
  }

  async update(id: number, data: UpdateEquipmentDto) {
    await this.findOne(id);
    return this.prisma.equipment.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.equipment.delete({ where: { id } });
    return { success: true };
  }
}