import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, PrismaClient } from '@prisma/client';
import { PrismaService } from '../../common';
import { CreateTemplateDto, ReplaceTemplateItemsDto } from './templates.dto';

@Injectable()
export class TemplatesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateTemplateDto) {
    return this.prisma.checklistTemplate.create({ data });
  }

  async list(typeId?: number) {
    return this.prisma.checklistTemplate.findMany({
      where: typeId ? { typeId } : undefined,
      orderBy: [{ typeId: 'asc' }, { id: 'desc' }],
      include: { items: true },
    });
  }

  async get(id: number) {
    const tpl = await this.prisma.checklistTemplate.findUnique({
      where: { id },
      include: { sections: { orderBy: { seq: 'asc' } }, items: { orderBy: { seq: 'asc' } } },
    });
    if (!tpl) throw new NotFoundException('Template not found');
    return tpl;
  }

  async replaceItems(templateId: number, payload: ReplaceTemplateItemsDto) {
    const tpl = await this.get(templateId);
    const items = payload.items;
    if (!items?.length) throw new BadRequestException('Items required');

    return this.prisma.$transaction(async (tx: PrismaClient) => {
      // Remove existing items and sections
      await tx.checklistTemplateItem.deleteMany({ where: { templateId } });
      await tx.checklistTemplateSection.deleteMany({ where: { templateId } });

      // Create sections by part order
      const uniqueParts: string[] = [];
      for (const it of items) {
        if (!uniqueParts.includes(it.part)) uniqueParts.push(it.part);
      }
      const sectionMap: Record<string, number> = {};
      for (let i = 0; i < uniqueParts.length; i++) {
        const part = uniqueParts[i];
        const sec = await tx.checklistTemplateSection.create({
          data: { templateId, name: part, seq: i + 1 },
        });
        sectionMap[part] = sec.id;
      }

      // Create items
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        await tx.checklistTemplateItem.create({
          data: {
            templateId,
            sectionId: sectionMap[it.part],
            seq: i + 1,
            part: it.part,
            itemName: it.itemName,
            standard: it.standard,
            cycleUnit: it.cycleUnit,
            cycleValue: it.cycleValue ?? 1,
            method: it.method,
            required: it.required ?? true,
            remark: it.remark,
          },
        });
      }

      return this.get(templateId);
    });
  }

  async publish(id: number) {
    await this.get(id);
    return this.prisma.checklistTemplate.update({ where: { id }, data: { isActive: true } });
  }

  async getLatestActiveByType(typeId: number) {
    const tpl = await this.prisma.checklistTemplate.findFirst({
      where: { typeId, isActive: true },
      orderBy: [{ version: 'desc' }, { id: 'desc' }],
      include: { items: { orderBy: { seq: 'asc' } } },
    });
    if (!tpl) throw new NotFoundException('Active template not found for type');
    return tpl;
  }
}