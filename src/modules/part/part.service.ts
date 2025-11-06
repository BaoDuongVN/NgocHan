import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Part } from '../../db/entities/part.entity';

@Injectable()
export class PartService {
  constructor(@InjectModel(Part) private readonly partModel: typeof Part) {}

  public async create(input: {
    name: string;
    partNumber: string;
    unitPriceMinor: number;
  }): Promise<Part> {
    const part = await this.partModel.create({
      name: input.name,
      partNumber: input.partNumber,
      unitPriceMinor: input.unitPriceMinor,
    } as unknown as any);
    return part;
  }
}

