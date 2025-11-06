import { Controller, Get, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { ReportService } from './report.service';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('ADMIN')
@Controller('reports')
export class ReportController {
  constructor(private readonly service: ReportService) {}

  @Get('revenue')
  public async getRevenue(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ): Promise<{
    status: number;
    message: string;
    data: Array<{
      date: string;
      totalAmount: { amountMinor: number; currency: string };
      paymentCount: number;
    }>;
  }> {
    const report = await this.service.getRevenueReport(startDate, endDate);
    return {
      status: HttpStatus.OK,
      message: 'Lấy báo cáo doanh thu thành công',
      data: report.map((item) => ({
        date: item.date,
        totalAmount: { amountMinor: item.totalAmountMinor, currency: 'VND' },
        paymentCount: item.paymentCount,
      })),
    } as any;
  }

  @Get('inventory/low-stock')
  public async getLowStock(): Promise<{
    status: number;
    message: string;
    data: Array<{
      inventoryId: string;
      centerId: string;
      centerName: string;
      partId: string;
      partName: string;
      partNumber: string;
      quantity: number;
      minThreshold: number;
    }>;
  }> {
    const report = await this.service.getLowStockInventory();
    return {
      status: HttpStatus.OK,
      message: 'Lấy báo cáo kho hàng sắp hết thành công',
      data: report,
    } as any;
  }
}

