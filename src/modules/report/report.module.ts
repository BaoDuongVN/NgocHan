import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';
import { Payment } from '../../db/entities/payment.entity';
import { Inventory } from '../../db/entities/inventory.entity';
import { Part } from '../../db/entities/part.entity';
import { ServiceCenter } from '../../db/entities/service-center.entity';
import { PaymentStatus } from '../../db/enums/payment-status.enum';

@Module({
  imports: [
    SequelizeModule.forFeature([Payment, Inventory, Part, ServiceCenter]),
  ],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}

