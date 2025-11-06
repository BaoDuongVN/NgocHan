import { IsNotEmpty, IsOptional, IsString, IsUUID, IsDateString } from 'class-validator';
import { IsEnum } from 'class-validator';
import { ServiceOrderStatus } from '../../../db/enums/service-order-status.enum';
import { TechnicianStatus } from '../../../db/enums/technician-status.enum';

export class CreateServiceOrderDto {
  @IsUUID()
  @IsNotEmpty()
  public requestId!: string;

  @IsOptional()
  @IsString()
  public checklist?: string;
}

export class AssignTechnicianDto {
  @IsUUID()
  @IsNotEmpty()
  public technicianId!: string;

  @IsUUID()
  @IsNotEmpty()
  public staffId!: string;

  @IsString()
  @IsNotEmpty()
  public name!: string;

  @IsOptional()
  @IsString()
  public note?: string;

  @IsOptional()
  @IsDateString()
  public startDate?: string;

  @IsOptional()
  @IsDateString()
  public endDate?: string;
}

export class UpdateServiceOrderStatusDto {
  @IsEnum(ServiceOrderStatus)
  public status!: ServiceOrderStatus;
}

export class TechnicianResponseDto {
  @IsEnum(TechnicianStatus)
  public status!: TechnicianStatus;
}
