import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Payment } from '../../db/entities/payment.entity';
import { Inventory } from '../../db/entities/inventory.entity';
import { Part } from '../../db/entities/part.entity';
import { ServiceCenter } from '../../db/entities/service-center.entity';
import { PaymentStatus } from '../../db/enums/payment-status.enum';
import { Op } from 'sequelize';

export interface RevenueReportItem {
  date: string;
  totalAmountMinor: number;
  paymentCount: number;
}

export interface LowStockInventoryItem {
  inventoryId: string;
  centerId: string;
  centerName: string;
  partId: string;
  partName: string;
  partNumber: string;
  quantity: number;
  minThreshold: number;
}

@Injectable()
export class ReportService {
  constructor(
    @InjectModel(Payment) private readonly paymentModel: typeof Payment,
    @InjectModel(Inventory) private readonly invModel: typeof Inventory,
    @InjectModel(Part) private readonly partModel: typeof Part,
    @InjectModel(ServiceCenter)
    private readonly centerModel: typeof ServiceCenter,
  ) {}

  public async getRevenueReport(
    startDate?: string,
    endDate?: string,
  ): Promise<RevenueReportItem[]> {
    const where: any = {
      status: PaymentStatus.PAID,
      paidAt: { [Op.ne]: null },
    };
    if (startDate || endDate) {
      where.paidAt = { ...where.paidAt };
      if (startDate) {
        const start = new Date(startDate);
        start.setUTCHours(0, 0, 0, 0);
        where.paidAt[Op.gte] = start;
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setUTCHours(23, 59, 59, 999);
        where.paidAt[Op.lte] = end;
      }
    }
    const sequelize = this.paymentModel.sequelize!;
    const payments = await this.paymentModel.findAll({
      where,
      attributes: [
        [sequelize.fn('DATE_TRUNC', 'day', sequelize.col('paid_at')), 'date'],
        [
          sequelize.fn('SUM', sequelize.col('amount_minor')),
          'totalAmountMinor',
        ],
        [sequelize.fn('COUNT', sequelize.col('payment_id')), 'paymentCount'],
      ],
      group: [sequelize.fn('DATE_TRUNC', 'day', sequelize.col('paid_at'))],
      order: [
        [sequelize.fn('DATE_TRUNC', 'day', sequelize.col('paid_at')), 'ASC'],
      ],
      raw: true,
    });
    return payments.map((p: any) => ({
      date: p.date ? new Date(p.date).toISOString().split('T')[0] : '',
      totalAmountMinor: Number(p.totalAmountMinor) || 0,
      paymentCount: Number(p.paymentCount) || 0,
    }));
  }

  public async getLowStockInventory(): Promise<LowStockInventoryItem[]> {
    const inventories = await this.invModel.findAll({
      include: [
        {
          model: ServiceCenter,
          as: 'center',
          attributes: ['centerId', 'name'],
        },
        {
          model: Part,
          as: 'part',
          attributes: ['partId', 'name', 'partNumber'],
        },
      ],
    });
    return inventories
      .filter((inv) => inv.quantity < inv.minThreshold)
      .map((inv) => ({
        inventoryId: inv.inventoryId,
        centerId: inv.centerId,
        centerName: (inv as any).center?.name ?? '',
        partId: inv.partId,
        partName: (inv as any).part?.name ?? '',
        partNumber: (inv as any).part?.partNumber ?? '',
        quantity: inv.quantity,
        minThreshold: inv.minThreshold,
      }));
  }
}
