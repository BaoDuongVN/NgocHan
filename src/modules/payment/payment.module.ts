import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { Payment } from '../../db/entities/payment.entity';
import { ServiceOrder } from '../../db/entities/service-order.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([Payment, ServiceOrder]),
  ],
  controllers: [PaymentController],
  providers: [PaymentService],
})
export class PaymentModule {}

