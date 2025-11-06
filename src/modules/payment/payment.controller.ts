import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/payment.dto';
import { createMoney } from '../../common/models/money';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('CUSTOMER', 'STAFF', 'ADMIN')
@Controller('payments')
export class PaymentController {
  constructor(private readonly service: PaymentService) {}

  @Post()
  public async create(@Body() dto: CreatePaymentDto): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      serviceId: string;
      method: string;
      amount: { amountMinor: number; currency: string };
      status: string;
    };
  }> {
    const money = createMoney(dto.amount.amountMinor, dto.amount.currency);
    const payment = await this.service.create({
      serviceId: dto.serviceId,
      method: dto.method,
      amountMinor: money.amountMinor,
    });
    return {
      status: HttpStatus.CREATED,
      message: 'Tạo thanh toán thành công',
      data: {
        id: payment.paymentId,
        serviceId: payment.serviceId,
        method: payment.method,
        amount: { amountMinor: payment.amountMinor, currency: 'VND' },
        status: payment.status,
      },
    } as any;
  }

  @Patch(':id/mark-paid')
  public async markPaid(@Param('id') id: string): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      status: string;
      paidAt: string;
    };
  }> {
    const payment = await this.service.markPaid(id);
    return {
      status: HttpStatus.OK,
      message: 'Đánh dấu thanh toán thành công',
      data: {
        id: payment.paymentId,
        status: payment.status,
        paidAt: payment.paidAt ? payment.paidAt.toISOString() : '',
      },
    } as any;
  }

  @Patch(':id/mark-failed')
  public async markFailed(@Param('id') id: string): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      status: string;
    };
  }> {
    const payment = await this.service.markFailed(id);
    return {
      status: HttpStatus.OK,
      message: 'Đánh dấu thanh toán thất bại',
      data: {
        id: payment.paymentId,
        status: payment.status,
      },
    } as any;
  }

  @Get('by-service/:service_id')
  public async findByService(@Param('service_id') serviceId: string): Promise<{
    status: number;
    message: string;
    data: Array<{
      id: string;
      serviceId: string;
      method: string;
      amount: { amountMinor: number; currency: string };
      status: string;
      paidAt: string | null;
      createdAt: string;
    }>;
  }> {
    const payments = await this.service.findByServiceId(serviceId);
    return {
      status: HttpStatus.OK,
      message: 'Lấy danh sách thanh toán thành công',
      data: payments.map((p) => ({
        id: p.paymentId,
        serviceId: p.serviceId,
        method: p.method,
        amount: { amountMinor: p.amountMinor, currency: 'VND' },
        status: p.status,
        paidAt: p.paidAt ? p.paidAt.toISOString() : null,
        createdAt: p.createdAt.toISOString(),
      })),
    } as any;
  }
}

