import { Column, CreatedAt, Default, HasMany, Model, PrimaryKey, Table, UpdatedAt, DataType } from "sequelize-typescript";
import { Staff } from "./staff.entity";
import { Technician } from "./technician.entity";
import { Inventory } from "./inventory.entity";
import { Report } from "./report.entity";
import { ServiceRequest } from "./service-request.entity";

@Table({ tableName: "ServiceCenter", timestamps: true })
export class ServiceCenter extends Model<ServiceCenter> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "center_id" })
  declare centerId: string;

  @Column({ type: DataType.STRING, field: "name" })
  declare name: string;

  @Column({ type: DataType.STRING, field: "location" })
  declare location: string;

  @Column({ type: DataType.STRING, field: "contact" })
  declare contact: string;

  @CreatedAt
  @Column({ field: "created_at" })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  declare updatedAt: Date;

  @HasMany(() => Staff)
  declare staffs?: Staff[];

  @HasMany(() => Technician)
  declare technicians?: Technician[];

  @HasMany(() => Inventory)
  declare inventories?: Inventory[];

  @HasMany(() => Report)
  declare reports?: Report[];

  @HasMany(() => ServiceRequest)
  declare requests?: ServiceRequest[];
}


