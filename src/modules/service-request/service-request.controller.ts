import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
  HttpStatus,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { ServiceRequestService } from './service-request.service';
import {
  CreateServiceRequestDto,
  UpdateServiceRequestStatusDto,
} from './dto/service-request.dto';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('CUSTOMER')
@Controller('service-requests')
export class ServiceRequestController {
  constructor(private readonly service: ServiceRequestService) {}

  @Post()
  public async create(
    @Req() req: any,
    @Body() dto: CreateServiceRequestDto,
  ): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      status: string;
      description: string;
      vehicle: {
        id: string;
        vin: string;
        model: string;
        brand: string;
        year: number;
      };
      customer: { id: string; userId: string; address: string | null };
      centerId: string;
    };
  }> {
    const result = await this.service.createForUser(req.user.sub, dto);
    const sr = result.request;
    const customer = result.customer;
    const vehicle = result.vehicle;
    return {
      status: 201,
      message: 'Thành công',
      data: {
        id: sr.requestId,
        status: sr.status,
        description: sr.description,
        vehicle: {
          id: vehicle.vehicleId,
          vin: vehicle.vin,
          model: vehicle.model,
          brand: vehicle.brand,
          year: vehicle.year,
        },
        customer: {
          id: customer.customerId,
          userId: customer.userId,
          address: (customer as any).address ?? null,
        },
        centerId: sr.centerId,
      },
    } as any;
  }

  @Get('my')
  public async my(@Req() req: any): Promise<any[]> {
    const list = await this.service.findMy(req.user.sub);
    return list.map((s) => ({
      id: s.requestId,
      status: s.status,
      description: s.description,
      vehicleId: s.vehicleId,
      centerId: s.centerId,
    }));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('STAFF', 'ADMIN')
  @Patch(':id/status')
  public async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateServiceRequestStatusDto,
  ): Promise<{
    status: number;
    message: string;
    data: { id: string; status: string };
  }> {
    const updated = await this.service.updateStatus(id, dto.status);
    return {
      status: HttpStatus.OK,
      message: 'Cập nhật trạng thái yêu cầu thành công',
      data: { id: updated.requestId, status: updated.status },
    } as any;
  }
}
