import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { EvVehicle } from '../../db/entities/ev-vehicle.entity';
import { Customer } from '../../db/entities/customer.entity';

@Injectable()
export class VehicleService {
  constructor(
    @InjectModel(EvVehicle) private readonly vehicleModel: typeof EvVehicle,
    @InjectModel(Customer) private readonly customerModel: typeof Customer,
  ) {}

  public async createForUser(
    userId: string,
    params: { vin: string; model: string; brand: string; year: number },
  ): Promise<{ vehicle: EvVehicle; customer: Customer }> {
    const customer: Customer = await this.findOrCreateCustomer(userId);
    const existedVin: EvVehicle | null = await this.vehicleModel.findOne({
      where: { vin: params.vin },
    });
    if (existedVin) {
      throw new BadRequestException('Xe này đã tồn tại');
    }
    const vehicle = await this.vehicleModel.create({
      customerId: customer.customerId,
      vin: params.vin,
      model: params.model,
      brand: params.brand,
      year: params.year,
    } as unknown as any);
    return { vehicle, customer };
  }

  public async findMyVehicles(userId: string): Promise<EvVehicle[]> {
    const customer: Customer = await this.findOrCreateCustomer(userId);
    return this.vehicleModel.findAll({
      where: { customerId: customer.customerId },
    });
  }

  private async findOrCreateCustomer(userId: string): Promise<Customer> {
    const existing: Customer | null = await this.customerModel.findOne({
      where: { userId },
    });
    if (existing) return existing;
    const values = { userId };
    return this.customerModel.create(values as unknown as any);
  }
}
