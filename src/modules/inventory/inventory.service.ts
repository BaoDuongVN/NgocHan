import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Inventory } from '../../db/entities/inventory.entity';
import { ServiceCenter } from '../../db/entities/service-center.entity';
import { Part } from '../../db/entities/part.entity';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(Inventory) private readonly invModel: typeof Inventory,
    @InjectModel(ServiceCenter) private readonly centerModel: typeof ServiceCenter,
    @InjectModel(Part) private readonly partModel: typeof Part,
  ) {}

  public async create(input: {
    centerId: string;
    partId: string;
    quantity: number;
    minThreshold: number;
  }): Promise<Inventory> {
    const center: ServiceCenter | null = await this.centerModel.findByPk(input.centerId);
    if (!center) throw new BadRequestException(`Service Center không tồn tại: ${input.centerId}`);
    const part: Part | null = await this.partModel.findByPk(input.partId);
    if (!part) throw new BadRequestException(`Part không tồn tại: ${input.partId}`);
    const existingInv = await this.invModel.findOne({
      where: { centerId: center.centerId, partId: part.partId },
    });
    if (existingInv) {
      throw new BadRequestException(
        `Inventory đã tồn tại cho part này tại service center này. InventoryId: ${existingInv.inventoryId}`,
      );
    }
    const inv = await this.invModel.create({
      centerId: center.centerId,
      partId: part.partId,
      quantity: input.quantity,
      minThreshold: input.minThreshold,
    } as unknown as any);
    return inv;
  }

  public async updateQuantity(inventoryId: string, quantity: number): Promise<Inventory> {
    const inv: Inventory | null = await this.invModel.findByPk(inventoryId);
    if (!inv) throw new BadRequestException('Inventory không tồn tại');
    inv.quantity = quantity;
    await inv.save();
    return inv;
  }

  public async findByPartAndCenter(partId: string, centerId: string): Promise<Inventory | null> {
    return await this.invModel.findOne({
      where: { partId, centerId },
    });
  }

  public async findAll(): Promise<Inventory[]> {
    return await this.invModel.findAll();
  }
}

