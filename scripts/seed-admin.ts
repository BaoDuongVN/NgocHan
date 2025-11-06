import 'reflect-metadata';
import { Sequelize } from 'sequelize-typescript';
import * as bcrypt from 'bcrypt';
import { Dialect } from 'sequelize';
import { User } from '../src/db/entities/user.entity';
import { Customer } from '../src/db/entities/customer.entity';
import { Technician } from '../src/db/entities/technician.entity';
import { Staff } from '../src/db/entities/staff.entity';
import { ServiceCenter } from '../src/db/entities/service-center.entity';
import { EvVehicle } from '../src/db/entities/ev-vehicle.entity';
import { ServiceRequest } from '../src/db/entities/service-request.entity';
import { ServiceOrder } from '../src/db/entities/service-order.entity';
import { WorkOrder } from '../src/db/entities/work-order.entity';
import { Part } from '../src/db/entities/part.entity';
import { Inventory } from '../src/db/entities/inventory.entity';
import { PartUsage } from '../src/db/entities/part-usage.entity';
import { Payment } from '../src/db/entities/payment.entity';
import { Report } from '../src/db/entities/report.entity';
import { UserRole } from '../src/db/enums/user-role.enum';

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

  const email: string = 'admin@example.com';
  const plainPassword: string = 'Admin123';

  const existed = await User.findOne({ where: { email } });
  if (existed) {
    console.log('Admin already exists:', email);
    await sequelize.close();
    return;
  }

  const passwordHash: string = await bcrypt.hash(plainPassword, 10);
  const admin = await User.create({
    fullName: 'System Admin',
    email,
    password: passwordHash,
    phone: '0900000000',
    role: UserRole.ADMIN,
  } as unknown as any);

  console.log('Seeded admin:', {
    email,
    password: plainPassword,
    id: admin.userId,
  });
  await sequelize.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
