import { IsNotEmpty, IsInt, IsUUID, Min } from 'class-validator';

export class CreateInventoryDto {
  @IsUUID()
  @IsNotEmpty()
  public centerId!: string;

  @IsUUID()
  @IsNotEmpty()
  public partId!: string;

  @IsInt()
  @Min(0)
  public quantity!: number;

  @IsInt()
  @Min(0)
  public minThreshold!: number;
}

export class UpdateInventoryQuantityDto {
  @IsInt()
  @Min(0)
  public quantity!: number;
}

