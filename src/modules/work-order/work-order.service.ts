import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { WorkOrder } from '../../db/entities/work-order.entity';
import { ServiceOrder } from '../../db/entities/service-order.entity';
import { Staff } from '../../db/entities/staff.entity';
import { Technician } from '../../db/entities/technician.entity';
import { WorkOrderStatus } from '../../db/enums/work-order-status.enum';

@Injectable()
export class WorkOrderService {
  constructor(
    @InjectModel(WorkOrder) private readonly woModel: typeof WorkOrder,
    @InjectModel(ServiceOrder) private readonly soModel: typeof ServiceOrder,
    @InjectModel(Staff) private readonly staffModel: typeof Staff,
    @InjectModel(Technician) private readonly techModel: typeof Technician,
  ) {}

  public async create(input: {
    serviceId: string;
    staffId: string;
    technicianId: string;
    taskName: string;
    notes?: string;
    startedAt?: string;
    endAt?: string;
  }): Promise<WorkOrder> {
    const so: ServiceOrder | null = await this.soModel.findByPk(input.serviceId);
    if (!so) throw new BadRequestException('Service Order không tồn tại');
    const staff: Staff | null = await this.staffModel.findByPk(input.staffId);
    if (!staff) throw new BadRequestException('Staff không tồn tại');
    const tech: Technician | null = await this.techModel.findByPk(input.technicianId);
    if (!tech) throw new BadRequestException('Technician không tồn tại');
    const values: any = {
      serviceId: so.serviceId,
      staffId: staff.staffId,
      technicianId: tech.technicianId,
      taskName: input.taskName,
      notes: input.notes ?? '',
      status: WorkOrderStatus.TODO,
    };
    if (input.startedAt) values.startedAt = new Date(input.startedAt);
    if (input.endAt) values.endAt = new Date(input.endAt);
    const wo = await this.woModel.create(values);
    return wo;
  }

  public async updateStatus(workId: string, status: WorkOrderStatus): Promise<WorkOrder> {
    const wo: WorkOrder | null = await this.woModel.findByPk(workId);
    if (!wo) throw new BadRequestException('Work Order không tồn tại');
    wo.status = status;
    await wo.save();
    return wo;
  }
}

