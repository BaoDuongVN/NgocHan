import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ServiceOrderController } from './service-order.controller';
import { ServiceOrderService } from './service-order.service';
import { ServiceOrder } from '../../db/entities/service-order.entity';
import { ServiceRequest } from '../../db/entities/service-request.entity';
import { Technician } from '../../db/entities/technician.entity';
import { EvVehicle } from '../../db/entities/ev-vehicle.entity';
import { User } from '../../db/entities/user.entity';
import { WorkOrder } from '../../db/entities/work-order.entity';
import { Staff } from '../../db/entities/staff.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([
      ServiceOrder,
      ServiceRequest,
      Technician,
      EvVehicle,
      User,
      WorkOrder,
      Staff,
    ]),
  ],
  controllers: [ServiceOrderController],
  providers: [ServiceOrderService],
})
export class ServiceOrderModule {}
