import { BelongsTo, Column, Default, ForeignKey, HasMany, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { User } from "./user.entity";
import { EvVehicle } from "./ev-vehicle.entity";
import { ServiceRequest } from "./service-request.entity";

@Table({ tableName: "Customer", timestamps: false })
export class Customer extends Model<Customer> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "customer_id" })
  declare customerId: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, field: "user_id" })
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;

  @Column({ type: DataType.STRING, field: "address" })
  declare address: string;

  @HasMany(() => EvVehicle)
  declare vehicles?: EvVehicle[];

  @HasMany(() => ServiceRequest)
  declare requests?: ServiceRequest[];
}


