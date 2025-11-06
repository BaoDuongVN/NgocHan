import { Column, Default, HasMany, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { Inventory } from "./inventory.entity";
import { PartUsage } from "./part-usage.entity";

@Table({ tableName: "Part", timestamps: false })
export class Part extends Model<Part> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "part_id" })
  declare partId: string;

  @Column({ type: DataType.STRING, field: "name" })
  declare name: string;

  @Column({ type: DataType.STRING, field: "part_number" })
  declare partNumber: string;

  // Money minor units: integer in DB
  @Column({ type: DataType.INTEGER, field: "unit_price_minor" })
  declare unitPriceMinor: number;

  @HasMany(() => Inventory)
  declare inventories?: Inventory[];

  @HasMany(() => PartUsage)
  declare usages?: PartUsage[];
}


