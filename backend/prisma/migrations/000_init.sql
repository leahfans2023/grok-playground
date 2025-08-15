-- CreateTable
CREATE TABLE `EquipmentType` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `remark` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `EquipmentType_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Area` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NULL,
    `name` VARCHAR(191) NOT NULL,
    `parentId` INTEGER NULL,
    `level` INTEGER NULL,
    `path` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Area_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProductionLine` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NULL,
    `name` VARCHAR(191) NOT NULL,
    `areaId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `ProductionLine_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Equipment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `typeId` INTEGER NOT NULL,
    `lineId` INTEGER NULL,
    `areaId` INTEGER NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'active',
    `location` VARCHAR(191) NULL,
    `model` VARCHAR(191) NULL,
    `manufacturer` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Equipment_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CheckItemCatalog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `part` VARCHAR(191) NOT NULL,
    `itemName` VARCHAR(191) NOT NULL,
    `standard` VARCHAR(191) NOT NULL,
    `cycleUnit` VARCHAR(191) NOT NULL,
    `cycleValue` INTEGER NOT NULL DEFAULT 1,
    `method` VARCHAR(191) NULL,
    `enabled` BOOLEAN NOT NULL DEFAULT true,
    `remark` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ChecklistTemplate` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `typeId` INTEGER NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `version` INTEGER NOT NULL DEFAULT 1,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `remark` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `ChecklistTemplate_typeId_version_key`(`typeId`, `version`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ChecklistTemplateSection` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `templateId` INTEGER NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `seq` INTEGER NOT NULL DEFAULT 1,

    INDEX `ChecklistTemplateSection_templateId_seq_idx`(`templateId`, `seq`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ChecklistTemplateItem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `templateId` INTEGER NOT NULL,
    `sectionId` INTEGER NULL,
    `catalogItemId` INTEGER NULL,
    `seq` INTEGER NOT NULL DEFAULT 1,
    `part` VARCHAR(191) NOT NULL,
    `itemName` VARCHAR(191) NOT NULL,
    `standard` VARCHAR(191) NOT NULL,
    `cycleUnit` VARCHAR(191) NOT NULL,
    `cycleValue` INTEGER NOT NULL DEFAULT 1,
    `method` VARCHAR(191) NULL,
    `required` BOOLEAN NOT NULL DEFAULT true,
    `remark` VARCHAR(191) NULL,

    INDEX `ChecklistTemplateItem_templateId_seq_idx`(`templateId`, `seq`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `EquipmentChecklist` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `equipmentId` INTEGER NOT NULL,
    `typeId` INTEGER NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `templateId` INTEGER NULL,
    `templateVersion` INTEGER NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'draft',
    `version` INTEGER NOT NULL DEFAULT 1,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `EquipmentChecklist_equipmentId_idx`(`equipmentId`),
    INDEX `EquipmentChecklist_typeId_idx`(`typeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `EquipmentChecklistItem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `equipmentChecklistId` INTEGER NOT NULL,
    `templateItemId` INTEGER NULL,
    `seq` INTEGER NOT NULL DEFAULT 1,
    `part` VARCHAR(191) NOT NULL,
    `itemName` VARCHAR(191) NOT NULL,
    `standard` VARCHAR(191) NOT NULL,
    `cycleUnit` VARCHAR(191) NOT NULL,
    `cycleValue` INTEGER NOT NULL DEFAULT 1,
    `method` VARCHAR(191) NULL,
    `required` BOOLEAN NOT NULL DEFAULT true,
    `remark` VARCHAR(191) NULL,

    INDEX `EquipmentChecklistItem_equipmentChecklistId_seq_idx`(`equipmentChecklistId`, `seq`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PrintJob` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `jobName` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'queued',
    `mergeOutput` BOOLEAN NOT NULL DEFAULT true,
    `outputUrl` VARCHAR(191) NULL,
    `createdBy` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PrintJobItem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `jobId` INTEGER NOT NULL,
    `equipmentChecklistId` INTEGER NOT NULL,
    `seq` INTEGER NOT NULL DEFAULT 1,

    INDEX `PrintJobItem_jobId_seq_idx`(`jobId`, `seq`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Area` ADD CONSTRAINT `Area_parentId_fkey` FOREIGN KEY (`parentId`) REFERENCES `Area`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ProductionLine` ADD CONSTRAINT `ProductionLine_areaId_fkey` FOREIGN KEY (`areaId`) REFERENCES `Area`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Equipment` ADD CONSTRAINT `Equipment_typeId_fkey` FOREIGN KEY (`typeId`) REFERENCES `EquipmentType`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Equipment` ADD CONSTRAINT `Equipment_lineId_fkey` FOREIGN KEY (`lineId`) REFERENCES `ProductionLine`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Equipment` ADD CONSTRAINT `Equipment_areaId_fkey` FOREIGN KEY (`areaId`) REFERENCES `Area`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ChecklistTemplate` ADD CONSTRAINT `ChecklistTemplate_typeId_fkey` FOREIGN KEY (`typeId`) REFERENCES `EquipmentType`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ChecklistTemplateSection` ADD CONSTRAINT `ChecklistTemplateSection_templateId_fkey` FOREIGN KEY (`templateId`) REFERENCES `ChecklistTemplate`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ChecklistTemplateItem` ADD CONSTRAINT `ChecklistTemplateItem_templateId_fkey` FOREIGN KEY (`templateId`) REFERENCES `ChecklistTemplate`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ChecklistTemplateItem` ADD CONSTRAINT `ChecklistTemplateItem_sectionId_fkey` FOREIGN KEY (`sectionId`) REFERENCES `ChecklistTemplateSection`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ChecklistTemplateItem` ADD CONSTRAINT `ChecklistTemplateItem_catalogItemId_fkey` FOREIGN KEY (`catalogItemId`) REFERENCES `CheckItemCatalog`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EquipmentChecklist` ADD CONSTRAINT `EquipmentChecklist_equipmentId_fkey` FOREIGN KEY (`equipmentId`) REFERENCES `Equipment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EquipmentChecklist` ADD CONSTRAINT `EquipmentChecklist_typeId_fkey` FOREIGN KEY (`typeId`) REFERENCES `EquipmentType`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EquipmentChecklist` ADD CONSTRAINT `EquipmentChecklist_templateId_fkey` FOREIGN KEY (`templateId`) REFERENCES `ChecklistTemplate`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EquipmentChecklistItem` ADD CONSTRAINT `EquipmentChecklistItem_equipmentChecklistId_fkey` FOREIGN KEY (`equipmentChecklistId`) REFERENCES `EquipmentChecklist`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EquipmentChecklistItem` ADD CONSTRAINT `EquipmentChecklistItem_templateItemId_fkey` FOREIGN KEY (`templateItemId`) REFERENCES `ChecklistTemplateItem`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PrintJobItem` ADD CONSTRAINT `PrintJobItem_jobId_fkey` FOREIGN KEY (`jobId`) REFERENCES `PrintJob`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PrintJobItem` ADD CONSTRAINT `PrintJobItem_equipmentChecklistId_fkey` FOREIGN KEY (`equipmentChecklistId`) REFERENCES `EquipmentChecklist`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

