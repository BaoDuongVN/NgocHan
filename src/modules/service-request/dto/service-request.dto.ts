import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { IsEnum } from 'class-validator';
import { ServiceRequestStatus } from '../../../db/enums/service-request-status.enum';

export class CreateServiceRequestDto {
  @IsUUID()
  @IsNotEmpty()
  public vehicleId!: string;

  @IsUUID()
  @IsNotEmpty()
  public centerId!: string;

  @IsString()
  @IsNotEmpty()
  public description!: string;
}

export class UpdateServiceRequestStatusDto {
  @IsEnum(ServiceRequestStatus)
  public status!: ServiceRequestStatus;
}


