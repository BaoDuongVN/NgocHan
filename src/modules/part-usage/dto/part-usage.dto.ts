import { IsNotEmpty, IsInt, IsUUID, Min } from 'class-validator';

export class CreatePartUsageDto {
  @IsUUID()
  @IsNotEmpty()
  public workId!: string;

  @IsUUID()
  @IsNotEmpty()
  public partId!: string;

  @IsInt()
  @Min(1)
  public quantityUsed!: number;
}

