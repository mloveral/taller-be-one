import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ type: String, example: 'Laptop' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(80)
  name: string;

  @ApiProperty({ type: Number, example: 1000 })
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiProperty({ type: String, example: 'A pricey laptop' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  description?: string;
}
