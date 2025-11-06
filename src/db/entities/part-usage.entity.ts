import { BelongsTo, Column, Default, ForeignKey, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { WorkOrder } from "./work-order.entity";
import { Part } from "./part.entity";

@Table({ tableName: "PartUsage", timestamps: false })
export class PartUsage extends Model<PartUsage> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "part_usage_id" })
  declare partUsageId: string;

  @ForeignKey(() => WorkOrder)
  @Column({ type: DataType.UUID, field: "work_id" })
  declare workId: string;

  @BelongsTo(() => WorkOrder)
  declare work: WorkOrder;

  @ForeignKey(() => Part)
  @Column({ type: DataType.UUID, field: "part_id" })
  declare partId: string;

  @BelongsTo(() => Part)
  declare part: Part;

  @Column({ type: DataType.INTEGER, field: "quantity_used" })
  declare quantityUsed: number;
}


