import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common';
import { CreateAreaDto, UpdateAreaDto } from './areas.dto';

@Injectable()
export class AreasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateAreaDto) {
    return this.prisma.area.create({ data });
  }

  async findAll(parentId?: number) {
    return this.prisma.area.findMany({
      where: parentId !== undefined ? { parentId } : undefined,
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.area.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Area not found');
    return item;
  }

  async update(id: number, data: UpdateAreaDto) {
    await this.findOne(id);
    return this.prisma.area.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.area.delete({ where: { id } });
    return { success: true };
  }
}