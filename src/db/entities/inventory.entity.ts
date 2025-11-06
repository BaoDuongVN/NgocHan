import { BelongsTo, Column, Default, ForeignKey, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { ServiceCenter } from "./service-center.entity";
import { Part } from "./part.entity";

@Table({ tableName: "Inventory", timestamps: false })
export class Inventory extends Model<Inventory> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "inventory_id" })
  declare inventoryId: string;

  @ForeignKey(() => ServiceCenter)
  @Column({ type: DataType.UUID, field: "center_id" })
  declare centerId: string;

  @BelongsTo(() => ServiceCenter)
  declare center: ServiceCenter;

  @ForeignKey(() => Part)
  @Column({ type: DataType.UUID, field: "part_id" })
  declare partId: string;

  @BelongsTo(() => Part)
  declare part: Part;

  @Column({ type: DataType.INTEGER, field: "quantity" })
  declare quantity: number;

  @Column({ type: DataType.INTEGER, field: "min_threshold" })
  declare minThreshold: number;
}


