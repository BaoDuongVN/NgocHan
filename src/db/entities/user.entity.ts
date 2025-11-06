import { BelongsTo, Column, CreatedAt, Default, HasOne, Model, PrimaryKey, Table, UpdatedAt, DataType } from "sequelize-typescript";
import { Customer } from "./customer.entity";
import { Staff } from "./staff.entity";
import { Technician } from "./technician.entity";
import { UserRole } from "../enums/user-role.enum";

@Table({ tableName: "User", timestamps: true })
export class User extends Model<User> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "user_id" })
  declare userId: string;

  @Column({ type: DataType.STRING, field: "full_name" })
  declare fullName: string;

  @Column({ type: DataType.STRING, field: "email" })
  declare email: string;

  @Column({ type: DataType.STRING, field: "password" })
  declare password: string;

  @Column({ type: DataType.ENUM(...Object.values(UserRole)), field: "role" })
  declare role: UserRole;

  @Column({ type: DataType.STRING, field: "phone" })
  declare phone: string;

  @CreatedAt
  @Column({ field: "created_at" })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  declare updatedAt: Date;

  @HasOne(() => Customer)
  declare customer?: Customer;

  @HasOne(() => Staff)
  declare staff?: Staff;

  @HasOne(() => Technician)
  declare technician?: Technician;
}


