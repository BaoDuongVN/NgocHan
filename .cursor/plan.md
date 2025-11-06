# ENUM

```typescript
export enum ServiceRequest_status {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  REJECTED = 'REJECTED',
}

export enum ServiceOrder_status {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum WorkOrder_status {
  TODO = 'TODO',
  DOING = 'DOING',
  BLOCKED = 'BLOCKED',
  DONE = 'DONE',
  CANCELLED = 'CANCELLED',
}

export enum Payment_status {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
}

export enum User_role {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
  TECHNICIAN = 'TECHNICIAN',
}

export enum Report_type {
  REVENUE = 'REVENUE',
  INVENTORY = 'INVENTORY',
}
```

# User

```typescript
@Table({ tableName: 'User', timestamps: true })
export class User extends Model<User> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  user_id!: string;

  @Column(DataType.STRING)
  full_name!: string;

  @Column(DataType.STRING)
  email!: string;

  @Column(DataType.STRING)
  password!: string;

  @Column(DataType.ENUM(...Object.values(User_role)))
  role!: User_role;

  @Column(DataType.STRING)
  phone!: string;

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;

  @HasOne(() => Customer)
  customer?: Customer;

  @HasOne(() => Staff)
  staff?: Staff;

  @HasOne(() => Technician)
  technician?: Technician;
}
```

# Customer

```typescript
@Table({ tableName: 'Customer', timestamps: false })
export class Customer extends Model<Customer> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  customer_id!: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  user_id!: string;

  @BelongsTo(() => User)
  user!: User;

  @Column(DataType.STRING)
  address!: string;

  @HasMany(() => EV_Vehicle)
  vehicles?: EV_Vehicle[];

  @HasMany(() => ServiceRequest)
  requests?: ServiceRequest[];
}
```

# Staff

```typescript
@Table({ tableName: 'Staff', timestamps: false })
export class Staff extends Model<Staff> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  staff_id!: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  user_id!: string;

  @BelongsTo(() => User)
  user!: User;

  @ForeignKey(() => ServiceCenter)
  @Column(DataType.UUID)
  center_id!: string;

  @BelongsTo(() => ServiceCenter)
  center!: ServiceCenter;

  @Column(DataType.STRING)
  position!: string;
}
```

# Technician

```typescript
@Table({ tableName: 'Technician', timestamps: false })
export class Technician extends Model<Technician> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  technician_id!: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  user_id!: string;

  @BelongsTo(() => User)
  user!: User;

  @ForeignKey(() => ServiceCenter)
  @Column(DataType.UUID)
  center_id!: string;

  @BelongsTo(() => ServiceCenter)
  center!: ServiceCenter;

  @Column(DataType.STRING)
  skill_level!: string;
}
```

# Service_Center

```typescript
@Table({ tableName: 'ServiceCenter', timestamps: true })
export class ServiceCenter extends Model<ServiceCenter> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  center_id!: string;

  @Column(DataType.STRING)
  name!: string;

  @Column(DataType.STRING)
  location!: string;

  @Column(DataType.STRING)
  contact!: string;

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;

  @HasMany(() => Staff)
  staffs?: Staff[];

  @HasMany(() => Technician)
  technicians?: Technician[];

  @HasMany(() => Inventory)
  inventories?: Inventory[];

  @HasMany(() => Report)
  reports?: Report[];

  @HasMany(() => ServiceRequest)
  requests?: ServiceRequest[];
}
```

# EV_Vehicle

````typescript
@Table({ tableName: "EV_Vehicle", timestamps: false })
export class EV_Vehicle extends Model<EV_Vehicle> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  vehicle_id!: string;

  @ForeignKey(() => Customer)
  @Column(DataType.UUID)
  customer_id!: string;

  @BelongsTo(() => Customer)
  customer!: Customer;

  @Column(DataType.STRING)
  VIN!: string;

  @Column(DataType.STRING)
  model!: string;

  @Column(DataType.STRING)
  brand!: string;

  @Column(DataType.INTEGER)
  year!: number;

  @HasMany(() => ServiceRequest)
  requests?: ServiceRequest[];
}```
# Service_Request
```typescript
@Table({ tableName: "ServiceRequest", timestamps: true, updatedAt: false })
export class ServiceRequest extends Model<ServiceRequest> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  request_id!: string;

  @ForeignKey(() => Customer)
  @Column(DataType.UUID)
  customer_id!: string;

  @BelongsTo(() => Customer)
  customer!: Customer;

  @ForeignKey(() => EV_Vehicle)
  @Column(DataType.UUID)
  vehicle_id!: string;

  @BelongsTo(() => EV_Vehicle)
  vehicle!: EV_Vehicle;

  @ForeignKey(() => ServiceCenter)
  @Column(DataType.UUID)
  center_id!: string;

  @BelongsTo(() => ServiceCenter)
  center!: ServiceCenter;

  @Column(DataType.ENUM(...Object.values(ServiceRequest_status)))
  status!: ServiceRequest_status;

  @CreatedAt
  request_date!: Date;
}
````

# Service_Order

```typescript
@Table({ tableName: 'ServiceOrder', timestamps: true })
export class ServiceOrder extends Model<ServiceOrder> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  service_id!: string;

  @ForeignKey(() => ServiceRequest)
  @Column(DataType.UUID)
  request_id!: string;

  @BelongsTo(() => ServiceRequest)
  request!: ServiceRequest;

  @ForeignKey(() => Technician)
  @Column(DataType.UUID)
  technician_id!: string;

  @BelongsTo(() => Technician)
  technician!: Technician;

  @Column(DataType.STRING)
  checklist!: string;

  @Column(DataType.ENUM(...Object.values(ServiceOrder_status)))
  status!: ServiceOrder_status;

  @Column(DataType.DATE)
  start_date!: Date;

  @Column(DataType.DATE)
  end_date!: Date;

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;

  @HasMany(() => WorkOrder)
  works?: WorkOrder[];

  @HasMany(() => Payment)
  payments?: Payment[];
}
```

# Work_Order

```typescript
@Table({ tableName: 'WorkOrder', timestamps: false })
export class WorkOrder extends Model<WorkOrder> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: 'work_id' })
  workId!: string;

  @ForeignKey(() => ServiceOrder)
  @Column({ type: DataType.UUID, field: 'service_id' })
  serviceId!: string;

  @BelongsTo(() => ServiceOrder)
  service!: ServiceOrder;

  @ForeignKey(() => Staff)
  @Column({ type: DataType.UUID, field: 'staff_id' })
  staffId!: string;

  @BelongsTo(() => Staff)
  staff!: Staff;

  @ForeignKey(() => Technician)
  @Column({ type: DataType.UUID, field: 'technician_id' })
  technicianId!: string;

  @BelongsTo(() => Technician)
  technician!: Technician;

  @Column({ type: DataType.STRING, field: 'task_name' })
  taskName!: string;

  @Column({
    type: DataType.ENUM(...Object.values(WorkOrderStatus)),
    field: 'status',
  })
  status!: WorkOrderStatus;

  @Column({ type: DataType.STRING, field: 'notes' })
  notes!: string;

  @Column({ type: DataType.DATE, field: 'started_at' })
  startedAt!: Date;

  @Column({ type: DataType.DATE, field: 'end_at' })
  endAt!: Date;

  @HasMany(() => PartUsage)
  parts?: PartUsage[];
}
```

# Part

````typescript
@Table({ tableName: "Part", timestamps: false })
export class Part extends Model<Part> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "part_id" })
  partId!: string;

  @Column({ type: DataType.STRING, field: "name" })
  name!: string;

  @Column({ type: DataType.STRING, field: "part_number" })
  partNumber!: string;

  // Money minor units
  @Column({ type: DataType.INTEGER, field: "unit_price_minor" })
  unitPriceMinor!: number;

  @HasMany(() => Inventory)
  inventories?: Inventory[];

  @HasMany(() => PartUsage)
  usages?: PartUsage[];
}```
# Inventory
```typescript
@Table({ tableName: "Inventory", timestamps: false })
export class Inventory extends Model<Inventory> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: "inventory_id" })
  inventoryId!: string;

  @ForeignKey(() => ServiceCenter)
  @Column({ type: DataType.UUID, field: "center_id" })
  centerId!: string;

  @BelongsTo(() => ServiceCenter)
  center!: ServiceCenter;

  @ForeignKey(() => Part)
  @Column({ type: DataType.UUID, field: "part_id" })
  partId!: string;

  @BelongsTo(() => Part)
  part!: Part;

  @Column({ type: DataType.INTEGER, field: "quantity" })
  quantity!: number;

  @Column({ type: DataType.INTEGER, field: "min_threshold" })
  minThreshold!: number; // default 5 (set in service when creating)
}
````

# Part_Usage

```typescript
@Table({ tableName: 'PartUsage', timestamps: false })
export class PartUsage extends Model<PartUsage> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: 'part_usage_id' })
  partUsageId!: string;

  @ForeignKey(() => WorkOrder)
  @Column({ type: DataType.UUID, field: 'work_id' })
  workId!: string;

  @BelongsTo(() => WorkOrder)
  work!: WorkOrder;

  @ForeignKey(() => Part)
  @Column({ type: DataType.UUID, field: 'part_id' })
  partId!: string;

  @BelongsTo(() => Part)
  part!: Part;

  @Column({ type: DataType.INTEGER, field: 'quantity_used' })
  quantityUsed!: number;
}
```

# Payment

```typescript
@Table({ tableName: 'Payment', timestamps: true, updatedAt: false })
export class Payment extends Model<Payment> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: 'payment_id' })
  paymentId!: string;

  @ForeignKey(() => ServiceOrder)
  @Column({ type: DataType.UUID, field: 'service_id' })
  serviceId!: string;

  @BelongsTo(() => ServiceOrder)
  service!: ServiceOrder;

  @Column({ type: DataType.STRING, field: 'method' })
  method!: string;

  // Money minor units
  @Column({ type: DataType.INTEGER, field: 'amount_minor' })
  amountMinor!: number;

  @Column({
    type: DataType.ENUM(...Object.values(PaymentStatus)),
    field: 'status',
  })
  status!: PaymentStatus;

  @Column({ type: DataType.DATE, field: 'paid_at' })
  paidAt!: Date;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt!: Date;
}
```

# Report

```typescript
@Table({ tableName: 'Report', timestamps: true, updatedAt: false })
export class Report extends Model<Report> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID, field: 'report_id' })
  reportId!: string;

  @ForeignKey(() => ServiceCenter)
  @Column({ type: DataType.UUID, field: 'center_id' })
  centerId!: string;

  @BelongsTo(() => ServiceCenter)
  center!: ServiceCenter;

  @Column({ type: DataType.ENUM(...Object.values(ReportType)), field: 'type' })
  type!: ReportType;

  @Column({ type: DataType.STRING, field: 'content' })
  content!: string;

  @Column({ type: DataType.UUID, field: 'created_by' })
  createdBy!: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt!: Date;
}
```

# Tool / Tech Plan

## 1.1 Backend & Core

- **Runtime**: Node.js LTS
- **Framework**: **NestJS (TypeScript)**
- **ORM**: **sequelize + sequelize-typescript** (decorators, model mapping)
- **Database**: **PostgreSQL** (`public` schema, store all `Date` in **UTC**)
- **Auth**: **JWT (access token 1d)**, **bcrypt(10)**
- **Validation**: `class-validator`, `class-transformer`
- **Config**: `@nestjs/config` (ENV: `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE`, `JWT_SECRET`, …)
- **Log & Error Handling**: Global exception filter, logging interceptor (requestId)

---

## 1.2 Dev Experience & Quality

- **ESLint + Prettier**
- **.cursorrules** (UUIDv4, PascalCase table names, snake_case columns, no unique/index inside entity definitions)
- **Testing**: **Jest** (unit tests), **Supertest** (e2e tests)
- **Package manager**: npm

---

## 1.3 Database Strategy

- **Dev MVP**: `sequelize.sync()` (**no migrations**)

---

# 2. Implementation Plan (flow-driven)

## 2.1 Locked Functional Scope

- **Roles**: Customer / Staff / Technician / Admin
- **Auth**: Customer can **self-signup**; Admin can create Staff/Technician/Admin
- **Vehicle**: Only **Customer** can add their own vehicles
- **Inventory**: Manage **quantity**, alert **low stock** if `< 5` (default threshold)
- **Payment**: store payment history (multiple attempts), `amount`, `method`, `status`, `paid_at`
- **Report**: **Revenue by day**, **Low stock inventory**
- **Database**: `public` schema, store all `Date` in **UTC**, **no migrations** (MVP uses `sync()`)

---

## 2.2 Directory Structure

src/
├─ app.module.ts
├─ config/
│ └─ sequelize.config.ts
├─ db/
│ ├─ enums.ts
│ └─ entities/\*.entity.ts (UUIDv4, PascalCase table names, snake_case columns)
├─ common/
│ ├─ guards (AuthGuard, RolesGuard)
│ ├─ interceptors (RequestId, Logging)
│ └─ filters (GlobalHttpExceptionFilter)
└─ modules/
user/ customer/ technician/ staff/
service-center/ vehicle/
service-request/ service-order/ work-order/
part/ inventory/ part-usage/
payment/ report/

markdown
Copy code

---

## 2.3 Sprint Plan

### Sprint 1 — Core & Auth (Account Flow)

**Goal**: Customer signup, Admin creates internal accounts, DB uses UTC.

- Configure `SequelizeModule` (`timezone: 'Z'`, `autoLoadModels: true`, `synchronize: true`)
- **Auth**
  - `POST /auth/signup`
  - `POST /auth/login`
- **User**
  - `POST /users`
  - `PATCH /users/:id/role`
  - `GET /me`
- Guards: `AuthGuard(JWT)`, `RolesGuard`

**DoD**: Signup/Login/Role guard working.

---

### Sprint 2 — Vehicle & Service Request (Customer → SR)

- **Vehicle**
  - `POST /vehicles`
  - `GET /vehicles/my`
- **Service Request**
  - `POST /service-requests`
  - `GET /service-requests/my`

**DoD**: Customer can add vehicle and create SR.

---

### Sprint 3 — Staff triage & Service Order (Staff → SO)

- `PATCH /service-requests/:id/status`
- `POST /service-orders`
- `PATCH /service-orders/:id/assign-technician`
- `PATCH /service-orders/:id/status`

**DoD**: SR → SO conversion works based on roles.

---

### Sprint 4 — Work Orders & Part Usage (Technician executes)

- **WorkOrder**
  - `POST /work-orders`
  - `PATCH /work-orders/:id/status`
- **Part & Inventory**
  - `POST /parts`
  - `POST /inventory`
  - `PATCH /inventory/:id/quantity`
- **PartUsage**
  - `POST /part-usages` (deduct inventory)

**DoD**: Work execution and inventory deduction works.

---

### Sprint 5 — Payment (Complete & Pay)

- `POST /payments`
- `PATCH /payments/:id/mark-paid`
- `PATCH /payments/:id/mark-failed`
- `GET /payments/by-service/:service_id`

**Rule**: ServiceOrder considered **PAID** if exists `Payment.status = PAID`.

**DoD**: Multiple attempts logged; PAID/FAILED separated.

---

### Sprint 6 — Reports (Admin Flow)

- `GET /reports/revenue`
- `GET /reports/inventory/low-stock`

**DoD**: Revenue & Low stock report working (UTC-based).

---

### Sprint 7 — Testing & Hardening

- Unit tests (AAA)
- E2E (Customer → Payment)
- Refactor DTO, constants, optional Swagger

---

## 2.4 API Checklist (for E2E)

| Module         | Endpoints                                                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Auth           | `POST /auth/signup`, `POST /auth/login`                                                                                      |
| User           | `POST /users`, `PATCH /users/:id/role`, `GET /me`                                                                            |
| Vehicle        | `POST /vehicles`, `GET /vehicles/my`                                                                                         |
| ServiceRequest | `POST /service-requests`, `GET /service-requests/my`, `PATCH /service-requests/:id/status`                                   |
| ServiceOrder   | `POST /service-orders`, `PATCH /service-orders/:id/assign-technician`, `PATCH /service-orders/:id/status`                    |
| WorkOrder      | `POST /work-orders`, `PATCH /work-orders/:id/status`                                                                         |
| Part           | `POST /parts`                                                                                                                |
| Inventory      | `POST /inventory`, `PATCH /inventory/:id/quantity`                                                                           |
| PartUsage      | `POST /part-usages`                                                                                                          |
| Payment        | `POST /payments`, `PATCH /payments/:id/mark-paid`, `PATCH /payments/:id/mark-failed`, `GET /payments/by-service/:service_id` |
| Reports        | `GET /reports/revenue`, `GET /reports/inventory/low-stock`                                                                   |

---

## 2.5 Definition of Done (DOD)

- Follows **.cursorrules**, ESLint clean, Prettier formatted
- DTO validated; all `Date` stored **in UTC**
- Service methods ≤ 20 statements
- Unit test coverage ≥ 60%
- Both report APIs return correct results with demo data

---

## 2.6 Risks & Mitigation

| Risk                                                               | Mitigation                                                          |
| ------------------------------------------------------------------ | ------------------------------------------------------------------- |
| No migrations (using `sync()`) → schema mismatch between teammates | Commit entity definitions consistently; introduce migrations later. |
| Timezone display issues                                            | Store UTC, UI converts timezone, report grouping uses UTC.          |
| Missing index in production                                        | Acceptable for MVP; add indexes via migrations when scaling.        |

---
