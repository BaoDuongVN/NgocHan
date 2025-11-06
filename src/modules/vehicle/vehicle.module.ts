import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { VehicleController } from './vehicle.controller';
import { VehicleService } from './vehicle.service';
import { EvVehicle } from '../../db/entities/ev-vehicle.entity';
import { Customer } from '../../db/entities/customer.entity';

@Module({
  imports: [SequelizeModule.forFeature([EvVehicle, Customer])],
  controllers: [VehicleController],
  providers: [VehicleService],
})
export class VehicleModule {}


