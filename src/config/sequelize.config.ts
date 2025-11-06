import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { Dialect } from 'sequelize';

export function createSequelizeConfig(): SequelizeModuleOptions {
  const dialect: Dialect = 'postgres';
  return {
    dialect,
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USERNAME ?? 'postgres',
    password: process.env.DB_PASSWORD ?? '123',
    database: process.env.DB_DATABASE ?? 'NgocHan',
    autoLoadModels: true,
    synchronize: true,
    sync: { alter: true },
    timezone: 'UTC',
    logging: false,
    define: {
      underscored: true,
      freezeTableName: true,
    },
  };
}
