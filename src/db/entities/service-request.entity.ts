import {
  BelongsTo,
  Column,
  CreatedAt,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  DataType,
} from 'sequelize-typescript';
import { Customer } from './customer.entity';
import { EvVehicle } from './ev-vehicle.entity';
import { ServiceCenter } from './service-center.entity';
import { ServiceRequestStatus } from '../enums/service-request-status.enum';

@Table({ tableName: 'ServiceRequest', timestamps: true, updatedAt: false })
export class ServiceRequest extends Model<ServiceRequest> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: 'request_id' })
  declare requestId: string;

  @ForeignKey(() => Customer)
  @Column({ type: DataType.UUID, field: 'customer_id' })
  declare customerId: string;

  @BelongsTo(() => Customer)
  declare customer: Customer;

  @ForeignKey(() => EvVehicle)
  @Column({ type: DataType.UUID, field: 'vehicle_id' })
  declare vehicleId: string;

  @BelongsTo(() => EvVehicle)
  declare vehicle: EvVehicle;

  @ForeignKey(() => ServiceCenter)
  @Column({ type: DataType.UUID, field: 'center_id' })
  declare centerId: string;

  @BelongsTo(() => ServiceCenter)
  declare center: ServiceCenter;

  @Column({
    type: DataType.ENUM(...Object.values(ServiceRequestStatus)),
    field: 'status',
  })
  declare status: ServiceRequestStatus;

  @Column({ type: DataType.STRING, field: 'description' })
  declare description: string;

  @CreatedAt
  @Column({ field: 'request_date' })
  declare requestDate: Date;
}
