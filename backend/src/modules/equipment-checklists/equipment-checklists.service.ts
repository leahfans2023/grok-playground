import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common';
import { CreateFromTemplateDto, ReplaceEquipmentChecklistItemsDto } from './equipment-checklists.dto';
import { TemplatesService } from '../templates/templates.service';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

@Injectable()
export class EquipmentChecklistsService {
  constructor(private readonly prisma: PrismaService, private readonly templates: TemplatesService) {}

  async list(params: { q?: string; typeId?: number; equipmentId?: number }) {
    const { q, typeId, equipmentId } = params;
    return this.prisma.equipmentChecklist.findMany({
      where: {
        AND: [
          q ? { title: { contains: q } } : {},
          typeId ? { typeId } : {},
          equipmentId ? { equipmentId } : {},
        ],
      },
      orderBy: { id: 'desc' },
    });
  }

  async get(id: number) {
    const row = await this.prisma.equipmentChecklist.findUnique({
      where: { id },
      include: { items: { orderBy: { seq: 'asc' } }, equipment: true, type: true, template: true },
    });
    if (!row) throw new NotFoundException('Equipment checklist not found');
    return row;
  }

  async createFromTemplate(dto: CreateFromTemplateDto) {
    const equipment = await this.prisma.equipment.findUnique({ where: { id: dto.equipmentId } });
    if (!equipment) throw new BadRequestException('Equipment not found');

    const tpl = await this.templates.getLatestActiveByType(equipment.typeId);

    const title = dto.title ?? `${equipment.name}点检表`;

    return this.prisma.$transaction(async (tx) => {
      const eqcl = await tx.equipmentChecklist.create({
        data: {
          equipmentId: equipment.id,
          typeId: equipment.typeId,
          title,
          templateId: tpl.id,
          templateVersion: tpl.version,
          status: 'draft',
        },
      });

      for (let i = 0; i < tpl.items.length; i++) {
        const it = tpl.items[i];
        await tx.equipmentChecklistItem.create({
          data: {
            equipmentChecklistId: eqcl.id,
            templateItemId: it.id,
            seq: i + 1,
            part: it.part,
            itemName: it.itemName,
            standard: it.standard,
            cycleUnit: it.cycleUnit,
            cycleValue: it.cycleValue,
            method: it.method ?? undefined,
            required: it.required,
            remark: it.remark ?? undefined,
          },
        });
      }

      return this.get(eqcl.id);
    });
  }

  async replaceItems(id: number, payload: ReplaceEquipmentChecklistItemsDto) {
    const eqcl = await this.get(id);
    const items = payload.items;
    if (!items?.length) throw new BadRequestException('Items required');

    await this.prisma.equipmentChecklistItem.deleteMany({ where: { equipmentChecklistId: id } });

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      await this.prisma.equipmentChecklistItem.create({
        data: {
          equipmentChecklistId: id,
          seq: i + 1,
          part: it.part,
          itemName: it.itemName,
          standard: it.standard,
          cycleUnit: it.cycleUnit,
          cycleValue: it.cycleValue ?? 1,
          method: it.method,
          remark: it.remark,
        },
      });
    }

    return this.get(id);
  }

  async publish(id: number) {
    await this.get(id);
    return this.prisma.equipmentChecklist.update({ where: { id }, data: { status: 'published' } });
  }

  async generatePdfBytes(id: number): Promise<Uint8Array> {
    const data = await this.get(id);
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]); // A4 points
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const drawText = (text: string, x: number, y: number, size = 12) => {
      page.drawText(text, { x, y, size, font, color: rgb(0, 0, 0) });
    };

    let y = 800;
    drawText(`点检表: ${data.title}`, 50, y, 16);
    y -= 24;
    drawText(`设备: ${data.equipment.name} (${data.equipment.code})`, 50, y);
    y -= 18;
    drawText(`类型: ${data.type.name}`, 50, y);
    y -= 24;

    drawText('部位 / 项目 / 基准 / 周期', 50, y);
    y -= 16;

    for (const it of data.items) {
      const line = `${it.part} | ${it.itemName} | ${it.standard} | ${it.cycleValue}${it.cycleUnit}`;
      if (y < 60) {
        y = 800;
        pdfDoc.addPage([595.28, 841.89]);
      }
      drawText(line, 50, y);
      y -= 14;
    }

    return pdfDoc.save();
  }

  async generateBatchPdfBytes(ids: number[]): Promise<Uint8Array> {
    const mergedDoc = await PDFDocument.create();
    for (const id of ids) {
      const bytes = await this.generatePdfBytes(id);
      const doc = await PDFDocument.load(bytes);
      const pages = await mergedDoc.copyPages(doc, doc.getPageIndices());
      for (const p of pages) mergedDoc.addPage(p);
    }
    return mergedDoc.save();
  }
}