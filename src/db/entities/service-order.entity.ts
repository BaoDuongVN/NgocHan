import { BelongsTo, Column, CreatedAt, Default, ForeignKey, HasMany, Model, PrimaryKey, Table, UpdatedAt, DataType } from "sequelize-typescript";
import { ServiceRequest } from "./service-request.entity";
import { Technician } from "./technician.entity";
import { WorkOrder } from "./work-order.entity";
import { Payment } from "./payment.entity";
import { ServiceOrderStatus } from "../enums/service-order-status.enum";

@Table({ tableName: "ServiceOrder", timestamps: true })
export class ServiceOrder extends Model<ServiceOrder> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "service_id" })
  declare serviceId: string;

  @ForeignKey(() => ServiceRequest)
  @Column({ type: DataType.UUID, field: "request_id" })
  declare requestId: string;

  @BelongsTo(() => ServiceRequest)
  declare request: ServiceRequest;

  @ForeignKey(() => Technician)
  @Column({ type: DataType.UUID, field: "technician_id" })
  declare technicianId: string;

  @BelongsTo(() => Technician)
  declare technician: Technician;

  @Column({ type: DataType.STRING, field: "checklist" })
  declare checklist: string;

  @Column({ type: DataType.ENUM(...Object.values(ServiceOrderStatus)), field: "status" })
  declare status: ServiceOrderStatus;

  @Column({ type: DataType.DATE, field: "start_date" })
  declare startDate: Date;

  @Column({ type: DataType.DATE, field: "end_date" })
  declare endDate: Date;

  @CreatedAt
  @Column({ field: "created_at" })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  declare updatedAt: Date;

  @HasMany(() => WorkOrder)
  declare works?: WorkOrder[];

  @HasMany(() => Payment)
  declare payments?: Payment[];
}


