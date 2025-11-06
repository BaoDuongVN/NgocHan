import 'reflect-metadata';
import { Sequelize } from 'sequelize-typescript';
import { Dialect } from 'sequelize';
import { ServiceCenter } from '../src/db/entities/service-center.entity';
import { Staff } from '../src/db/entities/staff.entity';
import { Technician } from '../src/db/entities/technician.entity';
import { Inventory } from '../src/db/entities/inventory.entity';
import { Report } from '../src/db/entities/report.entity';
import { ServiceRequest } from '../src/db/entities/service-request.entity';
import { User } from '../src/db/entities/user.entity';
import { Customer } from '../src/db/entities/customer.entity';
import { EvVehicle } from '../src/db/entities/ev-vehicle.entity';
import { ServiceOrder } from '../src/db/entities/service-order.entity';
import { WorkOrder } from '../src/db/entities/work-order.entity';
import { Part } from '../src/db/entities/part.entity';
import { PartUsage } from '../src/db/entities/part-usage.entity';
import { Payment } from '../src/db/entities/payment.entity';

async function main(): Promise<void> {
  const dialect: Dialect = 'postgres';
  const sequelize = new Sequelize({
    dialect,
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USERNAME ?? 'postgres',
    password: process.env.DB_PASSWORD ?? '123',
    database: process.env.DB_DATABASE ?? 'NgocHan',
    timezone: 'UTC',
    logging: false,
    define: { underscored: true, freezeTableName: true },
    models: [
      // Full model set (consistent with AppModule)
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
    ],
  });

  await sequelize.authenticate();
  await sequelize.sync();

  const centers: Array<Pick<ServiceCenter, 'name' | 'location' | 'contact'>> = [
    { name: 'SC District 1', location: 'HCM - District 1', contact: '028-111-1111' },
    { name: 'SC District 3', location: 'HCM - District 3', contact: '028-333-3333' },
    { name: 'SC Thu Duc', location: 'HCM - Thu Duc City', contact: '028-222-2222' },
    { name: 'SC Ha Noi', location: 'Ha Noi - Hoan Kiem', contact: '024-111-1111' },
    { name: 'SC Da Nang', location: 'Da Nang - Hai Chau', contact: '0236-111-111' },
  ];

  for (const c of centers) {
    const existed = await ServiceCenter.findOne({ where: { name: c.name } });
    if (!existed) {
      await ServiceCenter.create(c as unknown as any);
      console.log('Created service center:', c.name);
    } else {
      console.log('Service center already exists:', c.name);
    }
  }

  await sequelize.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


