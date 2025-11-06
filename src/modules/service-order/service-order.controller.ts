import {
  Body,
  Controller,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { ServiceOrderService } from './service-order.service';
import {
  AssignTechnicianDto,
  CreateServiceOrderDto,
  UpdateServiceOrderStatusDto,
  TechnicianResponseDto,
} from './dto/service-order.dto';
import { TechnicianStatus } from '../../db/enums/technician-status.enum';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('STAFF', 'ADMIN')
@Controller('service-orders')
export class ServiceOrderController {
  constructor(private readonly service: ServiceOrderService) {}

  @Post()
  public async create(@Body() dto: CreateServiceOrderDto): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      status: string;
      checklist: string;
      vehicle: {
        id: string;
        vin: string;
        model: string;
        brand: string;
        year: number;
      };
    };
  }> {
    const result = await this.service.create(dto);
    const so = result.serviceOrder;
    const v = result.vehicle;
    return {
      status: HttpStatus.CREATED,
      message: 'Tạo lệnh dịch vụ thành công',
      data: {
        id: so.serviceId,
        status: so.status,
        checklist: so.checklist,
        vehicle: {
          id: v.vehicleId,
          vin: v.vin,
          model: v.model,
          brand: v.brand,
          year: v.year,
        },
      },
    } as any;
  }

  @Patch(':id/assign-technician')
  public async assign(
    @Param('id') id: string,
    @Body() dto: AssignTechnicianDto,
  ): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      technicianId: string;
      technicianName: string;
      skillLevel: string;
      startDate: string | null;
      endDate: string | null;
      workOrder: {
        id: string;
        taskName: string;
        notes: string;
      };
    };
  }> {
    const result = await this.service.assignTechnician(
      id,
      dto.technicianId,
      dto.staffId,
      dto.name,
      dto.note,
      dto.startDate,
      dto.endDate,
    );
    const so = result.serviceOrder;
    const tech = result.technician;
    const user = result.user;
    const wo = result.workOrder;
    return {
      status: HttpStatus.OK,
      message: 'Phân công kỹ thuật viên thành công',
      data: {
        id: so.serviceId,
        technicianId: so.technicianId,
        technicianName: user.fullName,
        skillLevel: tech.skillLevel,
        startDate: so.startDate ? so.startDate.toISOString() : null,
        endDate: so.endDate ? so.endDate.toISOString() : null,
        workOrder: {
          id: wo.workId,
          taskName: wo.taskName,
          notes: wo.notes,
        },
      },
    } as any;
  }

  @Patch(':id/status')
  public async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateServiceOrderStatusDto,
  ): Promise<{
    status: number;
    message: string;
    data: { id: string; status: string };
  }> {
    const so = await this.service.updateStatus(id, dto.status);
    return {
      status: HttpStatus.OK,
      message: 'Cập nhật trạng thái thành công',
      data: { id: so.serviceId, status: so.status },
    } as any;
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('TECHNICIAN')
  @Patch(':id/respond')
  public async respond(
    @Param('id') id: string,
    @Req() req: any,
    @Body() dto: TechnicianResponseDto,
  ): Promise<{
    status: number;
    message: string;
    data: { id: string; status: string };
  }> {
    const so = await this.service.respondToServiceOrder(
      id,
      req.user.sub,
      dto.status,
    );
    const message =
      dto.status === TechnicianStatus.ACCEPTED
        ? 'Chấp nhận nhiệm vụ thành công'
        : 'Từ chối nhiệm vụ thành công';
    return {
      status: HttpStatus.OK,
      message,
      data: { id: so.serviceId, status: so.status },
    } as any;
  }
}
