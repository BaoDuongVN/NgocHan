import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Payment } from '../../db/entities/payment.entity';
import { ServiceOrder } from '../../db/entities/service-order.entity';
import { PaymentStatus } from '../../db/enums/payment-status.enum';
import { createMoney } from '../../common/models/money';

@Injectable()
export class PaymentService {
  constructor(
    @InjectModel(Payment) private readonly paymentModel: typeof Payment,
    @InjectModel(ServiceOrder) private readonly soModel: typeof ServiceOrder,
  ) {}

  public async create(input: {
    serviceId: string;
    method: string;
    amountMinor: number;
  }): Promise<Payment> {
    const so: ServiceOrder | null = await this.soModel.findByPk(input.serviceId);
    if (!so) throw new BadRequestException('Service Order không tồn tại');
    const payment = await this.paymentModel.create({
      serviceId: so.serviceId,
      method: input.method,
      amountMinor: input.amountMinor,
      status: PaymentStatus.PENDING,
      paidAt: null as unknown as Date,
    } as unknown as any);
    return payment;
  }

  public async markPaid(paymentId: string): Promise<Payment> {
    const payment: Payment | null = await this.paymentModel.findByPk(paymentId);
    if (!payment) throw new BadRequestException('Payment không tồn tại');
    payment.status = PaymentStatus.PAID;
    payment.paidAt = new Date();
    await payment.save();
    return payment;
  }

  public async markFailed(paymentId: string): Promise<Payment> {
    const payment: Payment | null = await this.paymentModel.findByPk(paymentId);
    if (!payment) throw new BadRequestException('Payment không tồn tại');
    payment.status = PaymentStatus.FAILED;
    await payment.save();
    return payment;
  }

  public async findByServiceId(serviceId: string): Promise<Payment[]> {
    const so: ServiceOrder | null = await this.soModel.findByPk(serviceId);
    if (!so) throw new BadRequestException('Service Order không tồn tại');
    return await this.paymentModel.findAll({
      where: { serviceId: so.serviceId },
      order: [['createdAt', 'DESC']],
    });
  }
}

