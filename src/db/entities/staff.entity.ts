import { BelongsTo, Column, Default, ForeignKey, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { User } from "./user.entity";
import { ServiceCenter } from "./service-center.entity";

@Table({ tableName: "Staff", timestamps: false })
export class Staff extends Model<Staff> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "staff_id" })
  declare staffId: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, field: "user_id" })
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;

  @ForeignKey(() => ServiceCenter)
  @Column({ type: DataType.UUID, field: "center_id" })
  declare centerId: string;

  @BelongsTo(() => ServiceCenter)
  declare center: ServiceCenter;

  @Column({ type: DataType.STRING, field: "position" })
  declare position: string;
}


