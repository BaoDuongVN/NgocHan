import { BelongsTo, Column, Default, ForeignKey, HasMany, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { Customer } from "./customer.entity";
import { ServiceRequest } from "./service-request.entity";

@Table({ tableName: "EV_Vehicle", timestamps: false })
export class EvVehicle extends Model<EvVehicle> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "vehicle_id" })
  declare vehicleId: string;

  @ForeignKey(() => Customer)
  @Column({ type: DataType.UUID, field: "customer_id" })
  declare customerId: string;

  @BelongsTo(() => Customer)
  declare customer: Customer;

  @Column({ type: DataType.STRING, field: "vin" })
  declare vin: string;

  @Column({ type: DataType.STRING, field: "model" })
  declare model: string;

  @Column({ type: DataType.STRING, field: "brand" })
  declare brand: string;

  @Column({ type: DataType.INTEGER, field: "year" })
  declare year: number;

  @HasMany(() => ServiceRequest)
  declare requests?: ServiceRequest[];
}


