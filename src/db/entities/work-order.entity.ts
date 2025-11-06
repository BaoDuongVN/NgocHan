import { BelongsTo, Column, Default, ForeignKey, HasMany, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { ServiceOrder } from "./service-order.entity";
import { Staff } from "./staff.entity";
import { Technician } from "./technician.entity";
import { PartUsage } from "./part-usage.entity";
import { WorkOrderStatus } from "../enums/work-order-status.enum";

@Table({ tableName: "WorkOrder", timestamps: false })
export class WorkOrder extends Model<WorkOrder> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "work_id" })
  declare workId: string;

  @ForeignKey(() => ServiceOrder)
  @Column({ type: DataType.UUID, field: "service_id" })
  declare serviceId: string;

  @BelongsTo(() => ServiceOrder)
  declare service: ServiceOrder;

  @ForeignKey(() => Staff)
  @Column({ type: DataType.UUID, field: "staff_id" })
  declare staffId: string;

  @BelongsTo(() => Staff)
  declare staff: Staff;

  @ForeignKey(() => Technician)
  @Column({ type: DataType.UUID, field: "technician_id" })
  declare technicianId: string;

  @BelongsTo(() => Technician)
  declare technician: Technician;

  @Column({ type: DataType.STRING, field: "task_name" })
  declare taskName: string;

  @Column({ type: DataType.ENUM(...Object.values(WorkOrderStatus)), field: "status" })
  declare status: WorkOrderStatus;

  @Column({ type: DataType.STRING, field: "notes" })
  declare notes: string;

  @Column({ type: DataType.DATE, field: "started_at" })
  declare startedAt: Date;

  @Column({ type: DataType.DATE, field: "end_at" })
  declare endAt: Date;

  @HasMany(() => PartUsage)
  declare parts?: PartUsage[];
}


