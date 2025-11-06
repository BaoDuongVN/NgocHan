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

  const technicians: Array<{
    email: string;
    password: string;
    fullName: string;
    phone: string;
    skillLevel: string;
    centerIndex: number;
  }> = [
    { email: 'tech1@example.com', password: 'Tech123', fullName: 'Nguyen Van A', phone: '0901000001', skillLevel: 'Senior', centerIndex: 0 },
    { email: 'tech2@example.com', password: 'Tech123', fullName: 'Tran Thi B', phone: '0901000002', skillLevel: 'Intermediate', centerIndex: 0 },
    { email: 'tech3@example.com', password: 'Tech123', fullName: 'Le Van C', phone: '0901000003', skillLevel: 'Junior', centerIndex: 1 },
    { email: 'tech4@example.com', password: 'Tech123', fullName: 'Pham Thi D', phone: '0901000004', skillLevel: 'Senior', centerIndex: 2 },
    { email: 'tech5@example.com', password: 'Tech123', fullName: 'Hoang Van E', phone: '0901000005', skillLevel: 'Intermediate', centerIndex: 3 },
  ];

  for (const techData of technicians) {
    const existedUser = await User.findOne({ where: { email: techData.email } });
    if (existedUser) {
      console.log('Technician user already exists:', techData.email);
      continue;
    }

    const passwordHash: string = await bcrypt.hash(techData.password, 10);
    const user = await User.create({
      fullName: techData.fullName,
      email: techData.email,
      password: passwordHash,
      phone: techData.phone,
      role: UserRole.TECHNICIAN,
    } as unknown as any);

    const center = centers[techData.centerIndex % centers.length];
    const existedTech = await Technician.findOne({ where: { userId: user.userId } });
    if (!existedTech) {
      await Technician.create({
        userId: user.userId,
        centerId: center.centerId,
        skillLevel: techData.skillLevel,
      } as unknown as any);
      console.log('Created technician:', { email: techData.email, password: techData.password, skillLevel: techData.skillLevel, center: center.name });
    }
  }

  await sequelize.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

