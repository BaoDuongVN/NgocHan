import { IsInt, IsNotEmpty, IsString, Max, Min, Length, Matches } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateVehicleDto {
  @Transform(({ value }) => (typeof value === 'string' ? String(value).trim().toUpperCase() : value))
  @IsString({ message: 'VIN phải là chuỗi' })
  @IsNotEmpty({ message: 'VIN không được để trống' })
  @Length(17, 17, { message: 'VIN phải đúng 17 ký tự' })
  @Matches(/^[A-Za-z0-9]{17}$/, { message: 'VIN chỉ bao gồm chữ và số (17 ký tự)' })
  public vin!: string;

  @IsString()
  @IsNotEmpty()
  public model!: string;

  @IsString()
  @IsNotEmpty()
  public brand!: string;

  @IsInt()
  @Min(1980)
  @Max(2100)
  public year!: number;
}


