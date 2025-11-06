import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PartController } from './part.controller';
import { PartService } from './part.service';
import { Part } from '../../db/entities/part.entity';

@Module({
  imports: [SequelizeModule.forFeature([Part])],
  controllers: [PartController],
  providers: [PartService],
})
export class PartModule {}

