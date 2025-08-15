import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsString, Length } from 'class-validator';

export class CreateCatalogItemDto {
  @ApiProperty()
  @IsString()
  @Length(1, 200)
  part: string;

  @ApiProperty()
  @IsString()
  @Length(1, 300)
  itemName: string;

  @ApiProperty()
  @IsString()
  @Length(1, 500)
  standard: string;

  @ApiProperty()
  @IsString()
  cycleUnit: string; // day/week/month/shift/custom

  @ApiProperty({ default: 1 })
  @IsInt()
  cycleValue: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  method?: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  remark?: string;
}

export class UpdateCatalogItemDto extends PartialType(CreateCatalogItemDto) {}