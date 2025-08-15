import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Equipment Types
  const pump = await prisma.equipmentType.upsert({
    where: { code: 'PUMP' },
    update: {},
    create: { code: 'PUMP', name: '泵' },
  });

  // Areas
  const plant = await prisma.area.upsert({
    where: { id: 1 },
    update: {},
    create: { name: '厂区A', level: 1, path: '/厂区A' },
  });

  // Lines
  const lineA = await prisma.productionLine.upsert({
    where: { id: 1 },
    update: {},
    create: { name: '产线A', areaId: plant.id },
  });

  // Equipment
  const eq1 = await prisma.equipment.upsert({
    where: { code: 'EQ-001' },
    update: {},
    create: { code: 'EQ-001', name: '循环泵1号', typeId: pump.id, lineId: lineA.id },
  });

  // Catalog
  const c1 = await prisma.checkItemCatalog.create({
    data: { part: '机封', itemName: '泄漏检查', standard: '无泄漏', cycleUnit: 'day', cycleValue: 1 },
  });
  const c2 = await prisma.checkItemCatalog.create({
    data: { part: '轴承', itemName: '温升', standard: '<= 70℃', cycleUnit: 'day', cycleValue: 1 },
  });

  // Template
  const tpl = await prisma.checklistTemplate.create({
    data: { typeId: pump.id, name: '泵-日点检模板', isActive: true },
  });

  const sec1 = await prisma.checklistTemplateSection.create({ data: { templateId: tpl.id, name: '机封', seq: 1 } });
  const sec2 = await prisma.checklistTemplateSection.create({ data: { templateId: tpl.id, name: '轴承', seq: 2 } });

  await prisma.checklistTemplateItem.create({
    data: {
      templateId: tpl.id,
      sectionId: sec1.id,
      seq: 1,
      part: '机封',
      itemName: '泄漏检查',
      standard: '无泄漏',
      cycleUnit: 'day',
      cycleValue: 1,
      catalogItemId: c1.id,
    },
  });
  await prisma.checklistTemplateItem.create({
    data: {
      templateId: tpl.id,
      sectionId: sec2.id,
      seq: 2,
      part: '轴承',
      itemName: '温升',
      standard: '<= 70℃',
      cycleUnit: 'day',
      cycleValue: 1,
      catalogItemId: c2.id,
    },
  });

  console.log('Seed completed');
}

main().finally(async () => {
  await prisma.$disconnect();
});