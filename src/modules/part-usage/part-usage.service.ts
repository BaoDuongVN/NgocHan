import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { PartUsage } from '../../db/entities/part-usage.entity';
import { WorkOrder } from '../../db/entities/work-order.entity';
import { Part } from '../../db/entities/part.entity';
import { Inventory } from '../../db/entities/inventory.entity';
import { Technician } from '../../db/entities/technician.entity';
import { InventoryService } from '../inventory/inventory.service';

@Injectable()
export class PartUsageService {
  constructor(
    @InjectModel(PartUsage) private readonly puModel: typeof PartUsage,
    @InjectModel(WorkOrder) private readonly woModel: typeof WorkOrder,
    @InjectModel(Part) private readonly partModel: typeof Part,
    @InjectModel(Inventory) private readonly invModel: typeof Inventory,
    @InjectModel(Technician) private readonly techModel: typeof Technician,
    private readonly inventoryService: InventoryService,
  ) {}

  public async create(input: {
    workId: string;
    partId: string;
    quantityUsed: number;
  }): Promise<{ partUsage: PartUsage; inventory: Inventory }> {
    const wo: WorkOrder | null = await this.woModel.findByPk(input.workId);
    if (!wo) throw new BadRequestException('Work Order không tồn tại');
    const part: Part | null = await this.partModel.findByPk(input.partId);
    if (!part) throw new BadRequestException('Part không tồn tại');
    const tech: Technician | null = await this.techModel.findByPk(wo.technicianId);
    if (!tech) throw new BadRequestException('Technician không tồn tại');
    if (!tech.centerId) throw new BadRequestException('Technician chưa được gán vào Service Center');
    const centerId = tech.centerId;
    const inv: Inventory | null = await this.inventoryService.findByPartAndCenter(
      part.partId,
      centerId,
    );
    if (!inv) {
      throw new BadRequestException(
        `Inventory không tồn tại cho part này tại service center này. PartId: ${part.partId}, CenterId: ${centerId}. Vui lòng kiểm tra lại Technician có đúng Service Center không.`,
      );
    }
    if (inv.quantity < input.quantityUsed) {
      throw new BadRequestException('Số lượng trong kho không đủ');
    }
    inv.quantity -= input.quantityUsed;
    await inv.save();
    const pu = await this.puModel.create({
      workId: wo.workId,
      partId: part.partId,
      quantityUsed: input.quantityUsed,
    } as unknown as any);
    return { partUsage: pu, inventory: inv };
  }
}

