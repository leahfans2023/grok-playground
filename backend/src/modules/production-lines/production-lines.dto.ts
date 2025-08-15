import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Length } from 'class-validator';

export class CreateProductionLineDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @Length(0, 64)
  code?: string;

  @ApiProperty()
  @IsString()
  @Length(1, 200)
  name: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  areaId?: number;
}

export class UpdateProductionLineDto extends PartialType(CreateProductionLineDto) {}