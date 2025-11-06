import { BelongsTo, Column, Default, ForeignKey, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { User } from "./user.entity";
import { ServiceCenter } from "./service-center.entity";

@Table({ tableName: "Technician", timestamps: false })
export class Technician extends Model<Technician> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "technician_id" })
  declare technicianId: string;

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

  @Column({ type: DataType.STRING, field: "skill_level" })
  declare skillLevel: string;
}


