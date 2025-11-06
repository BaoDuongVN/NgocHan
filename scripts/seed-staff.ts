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

  const centers = await ServiceCenter.findAll();
  if (centers.length === 0) {
    console.log('No service centers found. Please run seed:centers first.');
    await sequelize.close();
    return;
  }

  const staffs: Array<{
    email: string;
    password: string;
    fullName: string;
    phone: string;
    position: string;
    centerIndex: number;
  }> = [
    { email: 'staff1@example.com', password: 'Staff123', fullName: 'Nguyen Thi F', phone: '0902000001', position: 'Receptionist', centerIndex: 0 },
    { email: 'staff2@example.com', password: 'Staff123', fullName: 'Tran Van G', phone: '0902000002', position: 'Service Advisor', centerIndex: 0 },
    { email: 'staff3@example.com', password: 'Staff123', fullName: 'Le Thi H', phone: '0902000003', position: 'Receptionist', centerIndex: 1 },
    { email: 'staff4@example.com', password: 'Staff123', fullName: 'Pham Van I', phone: '0902000004', position: 'Service Manager', centerIndex: 2 },
    { email: 'staff5@example.com', password: 'Staff123', fullName: 'Hoang Thi K', phone: '0902000005', position: 'Service Advisor', centerIndex: 3 },
  ];

  for (const staffData of staffs) {
    const existedUser = await User.findOne({ where: { email: staffData.email } });
    if (existedUser) {
      console.log('Staff user already exists:', staffData.email);
      continue;
    }

    const passwordHash: string = await bcrypt.hash(staffData.password, 10);
    const user = await User.create({
      fullName: staffData.fullName,
      email: staffData.email,
      password: passwordHash,
      phone: staffData.phone,
      role: UserRole.STAFF,
    } as unknown as any);

    const center = centers[staffData.centerIndex % centers.length];
    const existedStaff = await Staff.findOne({ where: { userId: user.userId } });
    if (!existedStaff) {
      await Staff.create({
        userId: user.userId,
        centerId: center.centerId,
        position: staffData.position,
      } as unknown as any);
      console.log('Created staff:', { email: staffData.email, password: staffData.password, position: staffData.position, center: center.name });
    }
  }

  await sequelize.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

