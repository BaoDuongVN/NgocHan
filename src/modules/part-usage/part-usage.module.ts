import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PartUsageController } from './part-usage.controller';
import { PartUsageService } from './part-usage.service';
import { PartUsage } from '../../db/entities/part-usage.entity';
import { WorkOrder } from '../../db/entities/work-order.entity';
import { Part } from '../../db/entities/part.entity';
import { Inventory } from '../../db/entities/inventory.entity';
import { Technician } from '../../db/entities/technician.entity';
import { InventoryModule } from '../inventory/inventory.module';

@Module({
  imports: [
    SequelizeModule.forFeature([
      PartUsage,
      WorkOrder,
      Part,
      Inventory,
      Technician,
    ]),
    InventoryModule,
  ],
  controllers: [PartUsageController],
  providers: [PartUsageService],
})
export class PartUsageModule {}

