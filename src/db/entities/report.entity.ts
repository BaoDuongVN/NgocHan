import { BelongsTo, Column, CreatedAt, Default, ForeignKey, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { ServiceCenter } from "./service-center.entity";
import { ReportType } from "../enums/report-type.enum";

@Table({ tableName: "Report", timestamps: true, updatedAt: false })
export class Report extends Model<Report> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "report_id" })
  declare reportId: string;

  @ForeignKey(() => ServiceCenter)
  @Column({ type: DataType.UUID, field: "center_id" })
  declare centerId: string;

  @BelongsTo(() => ServiceCenter)
  declare center: ServiceCenter;

  @Column({ type: DataType.ENUM(...Object.values(ReportType)), field: "type" })
  declare type: ReportType;

  @Column({ type: DataType.STRING, field: "content" })
  declare content: string;

  @Column({ type: DataType.UUID, field: "created_by" })
  declare createdBy: string;

  @CreatedAt
  @Column({ field: "created_at" })
  declare createdAt: Date;
}


