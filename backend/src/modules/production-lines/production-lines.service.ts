import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common';
import { CreateProductionLineDto, UpdateProductionLineDto } from './production-lines.dto';

@Injectable()
export class ProductionLinesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateProductionLineDto) {
    return this.prisma.productionLine.create({ data });
  }

  async findAll(areaId?: number, q?: string) {
    return this.prisma.productionLine.findMany({
      where: {
        AND: [
          areaId ? { areaId } : {},
          q ? { name: { contains: q } } : {},
        ],
      },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.productionLine.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Production line not found');
    return item;
  }

  async update(id: number, data: UpdateProductionLineDto) {
    await this.findOne(id);
    return this.prisma.productionLine.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.productionLine.delete({ where: { id } });
    return { success: true };
  }
}