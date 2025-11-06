import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { WorkOrderController } from './work-order.controller';
import { WorkOrderService } from './work-order.service';
import { WorkOrder } from '../../db/entities/work-order.entity';
import { ServiceOrder } from '../../db/entities/service-order.entity';
import { Staff } from '../../db/entities/staff.entity';
import { Technician } from '../../db/entities/technician.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([
      WorkOrder,
      ServiceOrder,
      Staff,
      Technician,
    ]),
  ],
  controllers: [WorkOrderController],
  providers: [WorkOrderService],
})
export class WorkOrderModule {}

