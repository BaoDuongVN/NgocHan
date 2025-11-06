import { IsNotEmpty, IsOptional, IsString, IsUUID, IsEnum, IsDateString } from 'class-validator';
import { WorkOrderStatus } from '../../../db/enums/work-order-status.enum';

export class CreateWorkOrderDto {
  @IsUUID()
  @IsNotEmpty()
  public serviceId!: string;

  @IsUUID()
  @IsNotEmpty()
  public staffId!: string;

  @IsUUID()
  @IsNotEmpty()
  public technicianId!: string;

  @IsString()
  @IsNotEmpty()
  public taskName!: string;

  @IsOptional()
  @IsString()
  public notes?: string;

  @IsOptional()
  @IsDateString()
  public startedAt?: string;

  @IsOptional()
  @IsDateString()
  public endAt?: string;
}

export class UpdateWorkOrderStatusDto {
  @IsEnum(WorkOrderStatus)
  public status!: WorkOrderStatus;
}

