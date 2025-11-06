import { Body, Controller, HttpStatus, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { WorkOrderService } from './work-order.service';
import { CreateWorkOrderDto, UpdateWorkOrderStatusDto } from './dto/work-order.dto';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('TECHNICIAN', 'STAFF', 'ADMIN')
@Controller('work-orders')
export class WorkOrderController {
  constructor(private readonly service: WorkOrderService) {}

  @Post()
  public async create(
    @Body() dto: CreateWorkOrderDto,
  ): Promise<{
    status: number;
    message: string;
    data: { id: string };
  }> {
    const wo = await this.service.create(dto);
    return {
      status: HttpStatus.CREATED,
      message: 'Tạo nhiệm vụ thành công',
      data: { id: wo.workId },
    } as any;
  }

  @Patch(':id/status')
  public async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateWorkOrderStatusDto,
  ): Promise<{
    status: number;
    message: string;
    data: { id: string; status: string };
  }> {
    const wo = await this.service.updateStatus(id, dto.status);
    return {
      status: HttpStatus.OK,
      message: 'Cập nhật trạng thái nhiệm vụ thành công',
      data: { id: wo.workId, status: wo.status },
    } as any;
  }
}

