import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { createSequelizeConfig } from './config/sequelize.config';
import { User } from './db/entities/user.entity';
import { Customer } from './db/entities/customer.entity';
import { Technician } from './db/entities/technician.entity';
import { Staff } from './db/entities/staff.entity';
import { ServiceCenter } from './db/entities/service-center.entity';
import { EvVehicle } from './db/entities/ev-vehicle.entity';
import { ServiceRequest } from './db/entities/service-request.entity';
import { ServiceOrder } from './db/entities/service-order.entity';
import { WorkOrder } from './db/entities/work-order.entity';
import { Part } from './db/entities/part.entity';
import { Inventory } from './db/entities/inventory.entity';
import { PartUsage } from './db/entities/part-usage.entity';
import { Payment } from './db/entities/payment.entity';
import { Report } from './db/entities/report.entity';
import { VehicleModule } from './modules/vehicle/vehicle.module';
import { ServiceRequestModule } from './modules/service-request/service-request.module';
import { ServiceOrderModule } from './modules/service-order/service-order.module';
import { WorkOrderModule } from './modules/work-order/work-order.module';
import { PartModule } from './modules/part/part.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { PartUsageModule } from './modules/part-usage/part-usage.module';
import { PaymentModule } from './modules/payment/payment.module';
import { ReportModule } from './modules/report/report.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SequelizeModule.forRootAsync({ useFactory: createSequelizeConfig }),
    SequelizeModule.forFeature([
      User,
      Customer,
      Technician,
      Staff,
      ServiceCenter,
      EvVehicle,
      ServiceRequest,
      ServiceOrder,
      WorkOrder,
      Part,
      Inventory,
      PartUsage,
      Payment,
      Report,
    ]),
    AuthModule,
    UserModule,
    VehicleModule,
    ServiceRequestModule,
    ServiceOrderModule,
    WorkOrderModule,
    PartModule,
    InventoryModule,
    PartUsageModule,
    PaymentModule,
    ReportModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
