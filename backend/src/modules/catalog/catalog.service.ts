import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common';
import { CreateCatalogItemDto, UpdateCatalogItemDto } from './catalog.dto';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateCatalogItemDto) {
    return this.prisma.checkItemCatalog.create({ data });
  }

  async findAll(part?: string, q?: string) {
    return this.prisma.checkItemCatalog.findMany({
      where: {
        AND: [
          part ? { part: { contains: part } } : {},
          q ? { OR: [{ itemName: { contains: q } }, { standard: { contains: q } }] } : {},
        ],
      },
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.checkItemCatalog.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Catalog item not found');
    return item;
  }

  async update(id: number, data: UpdateCatalogItemDto) {
    await this.findOne(id);
    return this.prisma.checkItemCatalog.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.checkItemCatalog.delete({ where: { id } });
    return { success: true };
  }
}