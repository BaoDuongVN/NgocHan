import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ServiceOrder } from '../../db/entities/service-order.entity';
import { ServiceRequest } from '../../db/entities/service-request.entity';
import { Technician } from '../../db/entities/technician.entity';
import { EvVehicle } from '../../db/entities/ev-vehicle.entity';
import { User } from '../../db/entities/user.entity';
import { WorkOrder } from '../../db/entities/work-order.entity';
import { Staff } from '../../db/entities/staff.entity';
import { ServiceOrderStatus } from '../../db/enums/service-order-status.enum';
import { WorkOrderStatus } from '../../db/enums/work-order-status.enum';
import { TechnicianStatus } from '../../db/enums/technician-status.enum';

@Injectable()
export class ServiceOrderService {
  constructor(
    @InjectModel(ServiceOrder) private readonly soModel: typeof ServiceOrder,
    @InjectModel(ServiceRequest)
    private readonly srModel: typeof ServiceRequest,
    @InjectModel(Technician) private readonly techModel: typeof Technician,
    @InjectModel(EvVehicle) private readonly vehicleModel: typeof EvVehicle,
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(WorkOrder) private readonly woModel: typeof WorkOrder,
    @InjectModel(Staff) private readonly staffModel: typeof Staff,
  ) {}

  public async create(input: {
    requestId: string;
    checklist?: string;
  }): Promise<{
    serviceOrder: ServiceOrder;
    serviceRequest: ServiceRequest;
    vehicle: EvVehicle;
  }> {
    const sr: ServiceRequest | null = await this.srModel.findByPk(
      input.requestId,
      { include: [{ model: EvVehicle, as: 'vehicle' }] },
    );
    if (!sr) throw new BadRequestException('Service Request không tồn tại');
    const vehicle: EvVehicle | null = (sr as any).vehicle as EvVehicle | null;
    if (!vehicle) throw new BadRequestException('Vehicle không tồn tại');
    const so = await this.soModel.create({
      requestId: sr.requestId,
      technicianId: undefined as never,
      checklist: input.checklist ?? '',
      status: ServiceOrderStatus.PENDING,
      startDate: null as unknown as Date,
      endDate: null as unknown as Date,
    } as unknown as any);
    return { serviceOrder: so, serviceRequest: sr, vehicle };
  }

  public async assignTechnician(
    serviceId: string,
    technicianId: string,
    staffId: string,
    taskName: string,
    notes?: string,
    startDate?: string,
    endDate?: string,
  ): Promise<{
    serviceOrder: ServiceOrder;
    technician: Technician;
    user: User;
    workOrder: WorkOrder;
  }> {
    const so: ServiceOrder | null = await this.soModel.findByPk(serviceId);
    if (!so) throw new BadRequestException('Service Order không tồn tại');
    if (so.status === ServiceOrderStatus.COMPLETED) {
      throw new BadRequestException(
        'Nhiệm vụ này đã hoàn thành, hãy phân công vào nhiệm vụ khác',
      );
    }
    if (so.status === ServiceOrderStatus.CANCELLED) {
      so.status = ServiceOrderStatus.PENDING;
    }
    const tech: Technician | null = await this.techModel.findByPk(
      technicianId,
      {
        include: [{ model: User, as: 'user' }],
      },
    );
    if (!tech) throw new BadRequestException('Technician không tồn tại');
    const user: User | null = (tech as any).user as User | null;
    if (!user)
      throw new BadRequestException('User của technician không tồn tại');
    const staff: Staff | null = await this.staffModel.findByPk(staffId);
    if (!staff) throw new BadRequestException('Staff không tồn tại');
    so.technicianId = tech.technicianId;
    if (startDate) {
      so.startDate = new Date(startDate);
    }
    if (endDate) {
      so.endDate = new Date(endDate);
    }
    await so.save();
    const wo = await this.woModel.create({
      serviceId: so.serviceId,
      staffId: staff.staffId,
      technicianId: tech.technicianId,
      taskName,
      notes: notes ?? '',
      status: WorkOrderStatus.TODO,
    } as unknown as any);
    return { serviceOrder: so, technician: tech, user, workOrder: wo };
  }

  public async updateStatus(
    serviceId: string,
    status: ServiceOrderStatus,
  ): Promise<ServiceOrder> {
    const so: ServiceOrder | null = await this.soModel.findByPk(serviceId);
    if (!so) throw new BadRequestException('Service Order không tồn tại');
    so.status = status;
    await so.save();
    return so;
  }

  public async respondToServiceOrder(
    serviceId: string,
    userId: string,
    technicianStatus: TechnicianStatus,
  ): Promise<ServiceOrder> {
    const so: ServiceOrder | null = await this.soModel.findByPk(serviceId);
    if (!so) throw new BadRequestException('Service Order không tồn tại');
    const tech: Technician | null = await this.techModel.findOne({
      where: { userId },
    });
    if (!tech) throw new BadRequestException('Bạn không phải là technician');
    if (so.technicianId !== tech.technicianId) {
      throw new BadRequestException(
        'Bạn không được phân công cho service order này',
      );
    }
    if (technicianStatus === TechnicianStatus.ACCEPTED) {
      so.status = ServiceOrderStatus.COMPLETED;
    } else if (technicianStatus === TechnicianStatus.REJECTED) {
      so.status = ServiceOrderStatus.CANCELLED;
    }
    await so.save();
    return so;
  }
}
