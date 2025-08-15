import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsInt, IsOptional, IsString, Length, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTemplateDto {
  @ApiProperty()
  @IsInt()
  typeId: number;

  @ApiProperty()
  @IsString()
  @Length(1, 200)
  name: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class TemplateItemInputDto {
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

  @ApiProperty({ required: false, default: 1 })
  @IsOptional()
  @IsInt()
  cycleValue?: number = 1;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  method?: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  required?: boolean = true;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  remark?: string;
}

export class ReplaceTemplateItemsDto {
  @ApiProperty({ type: [TemplateItemInputDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TemplateItemInputDto)
  items: TemplateItemInputDto[];
}