import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsOptional, IsString, Length } from 'class-validator';

export class CreateEquipmentTypeDto {
	@ApiProperty()
	@IsString()
	@Length(1, 64)
	code: string;

	@ApiProperty()
	@IsString()
	@Length(1, 200)
	name: string;

	@ApiProperty({ required: false })
	@IsOptional()
	@IsString()
	remark?: string;
}

export class UpdateEquipmentTypeDto extends PartialType(CreateEquipmentTypeDto) {}