import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { InventoryController } from './inventory.controller';
import { InventoryService } from './inventory.service';
import { Inventory } from '../../db/entities/inventory.entity';
import { ServiceCenter } from '../../db/entities/service-center.entity';
import { Part } from '../../db/entities/part.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([Inventory, ServiceCenter, Part]),
  ],
  controllers: [InventoryController],
  providers: [InventoryService],
  exports: [InventoryService],
})
export class InventoryModule {}

