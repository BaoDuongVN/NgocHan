import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ServiceRequestController } from './service-request.controller';
import { ServiceRequestService } from './service-request.service';
import { ServiceRequest } from '../../db/entities/service-request.entity';
import { Customer } from '../../db/entities/customer.entity';
import { EvVehicle } from '../../db/entities/ev-vehicle.entity';
import { ServiceCenter } from '../../db/entities/service-center.entity';

@Module({
  imports: [SequelizeModule.forFeature([ServiceRequest, Customer, EvVehicle, ServiceCenter])],
  controllers: [ServiceRequestController],
  providers: [ServiceRequestService],
})
export class ServiceRequestModule {}


