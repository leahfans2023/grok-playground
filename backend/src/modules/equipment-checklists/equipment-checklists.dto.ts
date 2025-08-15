import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateFromTemplateDto {
  @ApiProperty()
  @IsInt()
  equipmentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  title?: string;
}

export class EquipmentChecklistItemInputDto {
  @ApiProperty()
  @IsString()
  part: string;

  @ApiProperty()
  @IsString()
  itemName: string;

  @ApiProperty()
  @IsString()
  standard: string;

  @ApiProperty()
  @IsString()
  cycleUnit: string;

  @ApiProperty({ required: false })
  @IsOptional()
  cycleValue?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  method?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  remark?: string;
}

export class ReplaceEquipmentChecklistItemsDto {
  @ApiProperty({ type: [EquipmentChecklistItemInputDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EquipmentChecklistItemInputDto)
  items: EquipmentChecklistItemInputDto[];
}