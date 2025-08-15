import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Length } from 'class-validator';

export class CreateAreaDto {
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
  parentId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  level?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  path?: string;
}

export class UpdateAreaDto extends PartialType(CreateAreaDto) {}