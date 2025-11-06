import { BelongsTo, Column, CreatedAt, Default, ForeignKey, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { ServiceOrder } from "./service-order.entity";
import { PaymentStatus } from "../enums/payment-status.enum";

@Table({ tableName: "Payment", timestamps: true, updatedAt: false })
export class Payment extends Model<Payment> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "payment_id" })
  declare paymentId: string;

  @ForeignKey(() => ServiceOrder)
  @Column({ type: DataType.UUID, field: "service_id" })
  declare serviceId: string;

  @BelongsTo(() => ServiceOrder)
  declare service: ServiceOrder;

  @Column({ type: DataType.STRING, field: "method" })
  declare method: string;

  // Money minor units
  @Column({ type: DataType.INTEGER, field: "amount_minor" })
  declare amountMinor: number;

  @Column({ type: DataType.ENUM(...Object.values(PaymentStatus)), field: "status" })
  declare status: PaymentStatus;

  @Column({ type: DataType.DATE, allowNull: true, field: "paid_at" })
  declare paidAt: Date | null;

  @CreatedAt
  @Column({ field: "created_at" })
  declare createdAt: Date;
}


