import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ServiceRequest } from '../../db/entities/service-request.entity';
import { Customer } from '../../db/entities/customer.entity';
import { EvVehicle } from '../../db/entities/ev-vehicle.entity';
import { ServiceCenter } from '../../db/entities/service-center.entity';
import { ServiceRequestStatus } from '../../db/enums/service-request-status.enum';

@Injectable()
export class ServiceRequestService {
  constructor(
    @InjectModel(ServiceRequest) private readonly srModel: typeof ServiceRequest,
    @InjectModel(Customer) private readonly customerModel: typeof Customer,
    @InjectModel(EvVehicle) private readonly vehicleModel: typeof EvVehicle,
    @InjectModel(ServiceCenter) private readonly centerModel: typeof ServiceCenter,
  ) {}

  public async createForUser(
    userId: string,
    params: { vehicleId: string; centerId: string; description: string },
  ): Promise<{ request: ServiceRequest; customer: Customer; vehicle: EvVehicle }> {
    const customer: Customer | null = await this.customerModel.findOne({ where: { userId } });
    if (!customer) throw new BadRequestException('Khách hàng không tồn tại');

    const vehicle: EvVehicle | null = await this.vehicleModel.findOne({ where: { vehicleId: params.vehicleId, customerId: customer.customerId } });
    if (!vehicle) throw new BadRequestException('Xe không hợp lệ');

    const center: ServiceCenter | null = await this.centerModel.findByPk(params.centerId);
    if (!center) throw new BadRequestException('Trung tâm không hợp lệ');

    const created = await this.srModel.create({
      requestId: undefined as never,
      customerId: customer.customerId,
      vehicleId: vehicle.vehicleId,
      centerId: center.centerId,
      status: ServiceRequestStatus.PENDING,
      description: params.description,
    } as unknown as any);
    return { request: created, customer, vehicle };
  }

  public async findMy(userId: string): Promise<ServiceRequest[]> {
    const customer: Customer | null = await this.customerModel.findOne({ where: { userId } });
    if (!customer) return [];
    return this.srModel.findAll({ where: { customerId: customer.customerId } });
  }

  public async updateStatus(id: string, status: ServiceRequestStatus): Promise<ServiceRequest> {
    const sr: ServiceRequest | null = await this.srModel.findByPk(id);
    if (!sr) {
      throw new BadRequestException('Yêu cầu không tồn tại');
    }
    sr.status = status;
    await sr.save();
    return sr;
  }
}


