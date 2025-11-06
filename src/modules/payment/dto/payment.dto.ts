import { IsNotEmpty, IsString, IsUUID, IsInt, Min, ValidateNested, IsObject } from 'class-validator';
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

export class CreatePaymentDto {
  @IsUUID()
  @IsNotEmpty()
  public serviceId!: string;

  @IsString()
  @IsNotEmpty()
  public method!: string;

  @IsObject()
  @ValidateNested()
  @Type(() => MoneyDto)
  public amount!: MoneyDto;
}

