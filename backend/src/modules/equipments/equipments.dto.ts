import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Length } from 'class-validator';

export class CreateEquipmentDto {
  @ApiProperty()
  @IsString()
  @Length(1, 64)
  code: string;

  @ApiProperty()
  @IsString()
  @Length(1, 200)
  name: string;

  @ApiProperty()
  @IsInt()
  typeId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  lineId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  areaId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  model?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  manufacturer?: string;
}

export class UpdateEquipmentDto extends PartialType(CreateEquipmentDto) {}