import { IsNotEmpty, IsInt, IsString, Min, ValidateNested, IsObject } from 'class-validator';
import { Type } from 'class-transformer';
import { Money } from '../../../common/models/money';

class MoneyDto implements Money {
  @IsInt()
  @Min(0)
  public amountMinor!: number;

  @IsString()
  @IsNotEmpty()
  public currency!: string;
}

export class CreatePartDto {
  @IsString()
  @IsNotEmpty()
  public name!: string;

  @IsString()
  @IsNotEmpty()
  public partNumber!: string;

  @IsObject()
  @ValidateNested()
  @Type(() => MoneyDto)
  public unitPrice!: MoneyDto;
}

