# Frontend Integration Guide

## Base Configuration

### Base URL

```
http://localhost:3000
```

### Authentication

- **Type**: JWT Bearer Token
- **Header**: `Authorization: Bearer <accessToken>`
- **Token Expiry**: 1 day (default NestJS JWT)
- **Token Location**: Response từ `POST /auth/signup` hoặc `POST /auth/login`
- **Token Storage**: Lưu trong localStorage/sessionStorage sau khi login

### Response Format

**Success Response:**

```json
{
  "status": 200,
  "message": "Thông báo thành công (tiếng Việt)",
  "data": {
    /* response data */
  }
}
```

**Error Response:**

```json
{
  "status": 400,
  "message": "Thông báo lỗi (tiếng Việt)"
}
```

**Status Codes:**

- `200` - Success
- `201` - Created
- `400` - Bad Request (Validation errors)
- `401` - Unauthorized (Token missing/invalid)
- `403` - Forbidden (Insufficient permissions)

---

## Enums

### UserRole

```typescript
enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
  TECHNICIAN = 'TECHNICIAN',
}
```

### ServiceRequestStatus

```typescript
enum ServiceRequestStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  REJECTED = 'REJECTED',
}
```

### ServiceOrderStatus

```typescript
enum ServiceOrderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}
```

### WorkOrderStatus

```typescript
enum WorkOrderStatus {
  TODO = 'TODO',
  DOING = 'DOING',
  BLOCKED = 'BLOCKED',
  DONE = 'DONE',
  CANCELLED = 'CANCELLED',
}
```

### PaymentStatus

```typescript
enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
}
```

### TechnicianStatus

```typescript
enum TechnicianStatus {
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}
```

### Money Format

```typescript
interface Money {
  amountMinor: number; // Số tiền tính bằng đồng (minor units)
  currency: string; // "VND"
}
```

**Example:**

- 100,000 VND = `{ amountMinor: 100000, currency: "VND" }`
- Display: `amountMinor / 100` để hiển thị với 2 số thập phân (nếu cần)

---

## API Endpoints

### 1. Authentication

#### POST /auth/signup

**No Auth Required**

**Request:**

```json
{
  "fullName": "string (required, not empty)",
  "email": "string (required, valid email format, will be normalized to lowercase)",
  "password": "string (required, min 6 characters)",
  "phone": "string (required)"
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Đăng ký thành công",
  "data": {
    "accessToken": "jwt-token-string"
  }
}
```

**Error Cases:**

- Email đã tồn tại → `400: "Email đã tồn tại"`
- Validation errors → `400: "email must be an email; password must be longer than or equal to 6 characters"`

#### POST /auth/login

**No Auth Required**

**Request:**

```json
{
  "email": "string (required, valid email format, will be normalized to lowercase)",
  "password": "string (required, min 6 characters)"
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Đăng nhập thành công",
  "data": {
    "accessToken": "jwt-token-string"
  }
}
```

**Error Cases:**

- Email không tồn tại hoặc password sai → `401: "Đăng nhập thất bại"`

---

### 2. User Management

#### GET /users/me

**Auth Required: All Roles**

**Response:**

```json
{
  "status": 200,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "email": "string",
    "role": "CUSTOMER | ADMIN | STAFF | TECHNICIAN"
  }
}
```

#### POST /users

**Auth Required: ADMIN**

**Request:**

```json
{
  "fullName": "string",
  "email": "string",
  "password": "string",
  "phone": "string",
  "role": "ADMIN | STAFF | TECHNICIAN"
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Thành công",
  "data": {
    "id": "uuid"
  }
}
```

#### PATCH /users/:id/role

**Auth Required: ADMIN**

**Request:**

```json
{
  "role": "ADMIN | STAFF | TECHNICIAN | CUSTOMER"
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "role": "ADMIN"
  }
}
```

---

### 3. Vehicle Management

#### POST /vehicles

**Auth Required: CUSTOMER**

**Request:**

```json
{
  "vin": "string (required, exactly 17 alphanumeric characters, will be normalized to uppercase)",
  "model": "string (required)",
  "brand": "string (required)",
  "year": 2024 (required, integer, min: 1980, max: 2100)
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Đăng ký xe thành công",
  "data": {
    "id": "uuid",
    "vin": "ABC123XYZ45678901",
    "model": "Model S",
    "brand": "Tesla",
    "year": 2024,
    "customer": {
      "id": "uuid",
      "userId": "uuid",
      "address": "string | null"
    }
  }
}
```

**Error Cases:**

- VIN đã tồn tại → `400: "Xe này đã tồn tại"`
- VIN không đúng format → `400: "VIN phải đúng 17 ký tự"` hoặc `"VIN chỉ bao gồm chữ và số (17 ký tự)"`

#### GET /vehicles/my

**Auth Required: CUSTOMER**

**Response:**

```json
{
  "status": 200,
  "message": "Thành công",
  "data": [
    {
      "id": "uuid",
      "vin": "ABC123XYZ45678901",
      "model": "Model S",
      "brand": "Tesla",
      "year": 2024
    }
  ]
}
```

---

### 4. Service Request

#### POST /service-requests

**Auth Required: CUSTOMER**

**Request:**

```json
{
  "vehicleId": "uuid (required)",
  "centerId": "uuid (required)",
  "description": "string (required, mô tả lí do cần gửi request)"
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "status": "PENDING",
    "description": "string",
    "vehicle": {
      "id": "uuid",
      "vin": "ABC123XYZ45678901",
      "model": "Model S",
      "brand": "Tesla",
      "year": 2024
    },
    "customer": {
      "id": "uuid",
      "userId": "uuid",
      "address": "string | null"
    },
    "centerId": "uuid"
  }
}
```

#### GET /service-requests/my

**Auth Required: CUSTOMER**

**Response:**

```json
{
  "status": 200,
  "message": "Thành công",
  "data": [
    {
      "id": "uuid",
      "status": "PENDING",
      "description": "string",
      "vehicleId": "uuid",
      "centerId": "uuid"
    }
  ]
}
```

#### PATCH /service-requests/:id/status

**Auth Required: STAFF/ADMIN**

**Request:**

```json
{
  "status": "PENDING | CONFIRMED | REJECTED"
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Cập nhật trạng thái yêu cầu thành công",
  "data": {
    "id": "uuid",
    "status": "CONFIRMED"
  }
}
```

---

### 5. Service Order

#### POST /service-orders

**Auth Required: STAFF/ADMIN**

**Request:**

```json
{
  "requestId": "uuid (required)",
  "checklist": "string (optional)"
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Tạo lệnh dịch vụ thành công",
  "data": {
    "id": "uuid",
    "status": "PENDING",
    "checklist": "string",
    "vehicle": {
      "id": "uuid",
      "vin": "ABC123XYZ45678901",
      "model": "Model S",
      "brand": "Tesla",
      "year": 2024
    }
  }
}
```

#### PATCH /service-orders/:id/assign-technician

**Auth Required: STAFF/ADMIN**

**Request:**

```json
{
  "technicianId": "uuid (required)",
  "staffId": "uuid (required)",
  "name": "string (required, task name)",
  "note": "string (optional)",
  "startDate": "ISO date string (optional, e.g., '2024-01-01T00:00:00.000Z')",
  "endDate": "ISO date string (optional, e.g., '2024-01-01T00:00:00.000Z')"
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Phân công kỹ thuật viên thành công",
  "data": {
    "id": "uuid",
    "technicianId": "uuid",
    "technicianName": "string",
    "skillLevel": "string",
    "startDate": "2024-01-01T00:00:00.000Z | null",
    "endDate": "2024-01-01T00:00:00.000Z | null",
    "workOrder": {
      "id": "uuid",
      "taskName": "string",
      "notes": "string"
    }
  }
}
```

**Error Cases:**

- ServiceOrder status = COMPLETED → `400: "Nhiệm vụ này đã hoàn thành, hãy phân công vào nhiệm vụ khác"`
- Nếu status = CANCELLED → Tự động set lại PENDING và tiếp tục phân công

**Note:** Tự động tạo WorkOrder khi phân công technician

#### PATCH /service-orders/:id/status

**Auth Required: STAFF/ADMIN**

**Request:**

```json
{
  "status": "PENDING | COMPLETED | CANCELLED"
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Cập nhật trạng thái thành công",
  "data": {
    "id": "uuid",
    "status": "COMPLETED"
  }
}
```

#### PATCH /service-orders/:id/respond

**Auth Required: TECHNICIAN**

**Request:**

```json
{
  "status": "ACCEPTED | REJECTED"
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Chấp nhận nhiệm vụ thành công" | "Từ chối nhiệm vụ thành công",
  "data": {
    "id": "uuid",
    "status": "COMPLETED" | "CANCELLED"
  }
}
```

**Business Logic:**

- `ACCEPTED` → ServiceOrder status = `COMPLETED`
- `REJECTED` → ServiceOrder status = `CANCELLED`

---

### 6. Work Order

#### POST /work-orders

**Auth Required: TECHNICIAN/STAFF/ADMIN**

**Request:**

```json
{
  "serviceId": "uuid (required)",
  "staffId": "uuid (required)",
  "technicianId": "uuid (required)",
  "taskName": "string (required)",
  "notes": "string (optional)",
  "startedAt": "ISO date string (optional)",
  "endAt": "ISO date string (optional)"
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "status": "TODO",
    "taskName": "string",
    "notes": "string",
    "startedAt": "2024-01-01T00:00:00.000Z | null",
    "endAt": "2024-01-01T00:00:00.000Z | null"
  }
}
```

#### PATCH /work-orders/:id/status

**Auth Required: TECHNICIAN/STAFF/ADMIN**

**Request:**

```json
{
  "status": "TODO | DOING | BLOCKED | DONE | CANCELLED"
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "status": "DONE"
  }
}
```

---

### 7. Part & Inventory

#### POST /parts

**Auth Required: STAFF/ADMIN**

**Request:**

```json
{
  "name": "string (required)",
  "partNumber": "string (required)",
  "unitPrice": {
    "amountMinor": 100000,
    "currency": "VND"
  }
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "name": "string",
    "partNumber": "string",
    "unitPrice": {
      "amountMinor": 100000,
      "currency": "VND"
    }
  }
}
```

#### POST /inventory

**Auth Required: STAFF/ADMIN**

**Request:**

```json
{
  "centerId": "uuid (required)",
  "partId": "uuid (required)",
  "quantity": 100,
  "minThreshold": 10
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "centerId": "uuid",
    "partId": "uuid",
    "quantity": 100,
    "minThreshold": 10
  }
}
```

**Error Cases:**

- Inventory đã tồn tại cho part này tại service center này → `400: "Inventory đã tồn tại cho part này tại service center này"`
- centerId hoặc partId không tồn tại → `400: "Service center không tồn tại"` hoặc `"Part không tồn tại"`

#### PATCH /inventory/:id/quantity

**Auth Required: STAFF/ADMIN**

**id = inventoryId (không phải partId)**

**Request:**

```json
{
  "quantity": 150
}
```

**Response:**

```json
{
  "status": 200,
  "message": "Cập nhật số lượng thành công",
  "data": {
    "id": "uuid",
    "quantity": 150
  }
}
```

#### GET /inventory

**Auth Required: STAFF/ADMIN**

**Query Params (optional):**

- `centerId`: uuid
- `partId`: uuid

**Response:**

```json
{
  "status": 200,
  "message": "Lấy danh sách kho hàng thành công",
  "data": [
    {
      "id": "uuid",
      "centerId": "uuid",
      "partId": "uuid",
      "quantity": 100,
      "minThreshold": 10
    }
  ]
}
```

---

### 8. Part Usage

#### POST /part-usages

**Auth Required: TECHNICIAN/STAFF/ADMIN**

**Request:**

```json
{
  "workId": "uuid (required)",
  "partId": "uuid (required)",
  "quantityUsed": 1
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Thành công",
  "data": {
    "id": "uuid",
    "workId": "uuid",
    "partId": "uuid",
    "quantityUsed": 1
  }
}
```

**Business Logic:**

- Tự động trừ `quantityUsed` từ Inventory
- Inventory được xác định theo ServiceCenter của Technician trong WorkOrder
- Nếu không đủ inventory → Error: `"Inventory không tồn tại cho part này tại service center này"`

**Error Cases:**

- Inventory không tồn tại → `400: "Inventory không tồn tại cho part này tại service center này"`
- Error message bao gồm `PartId` và `CenterId` để debug

---

### 9. Payment

#### POST /payments

**Auth Required: CUSTOMER/STAFF/ADMIN**

**Request:**

```json
{
  "serviceId": "uuid (required)",
  "method": "string (required, e.g., 'CASH', 'CARD', 'BANK_TRANSFER')",
  "amount": {
    "amountMinor": 1000000,
    "currency": "VND"
  }
}
```

**Response:**

```json
{
  "status": 201,
  "message": "Tạo thanh toán thành công",
  "data": {
    "id": "uuid",
    "serviceId": "uuid",
    "method": "CASH",
    "amount": {
      "amountMinor": 1000000,
      "currency": "VND"
    },
    "status": "PENDING"
  }
}
```

**Note:** Tạo payment với status = `PENDING` mặc định

#### PATCH /payments/:id/mark-paid

**Auth Required: CUSTOMER/STAFF/ADMIN**

**No body required**

**Response:**

```json
{
  "status": 200,
  "message": "Đánh dấu thanh toán thành công",
  "data": {
    "id": "uuid",
    "status": "PAID",
    "paidAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Note:** Sets `status = PAID` và `paidAt = now()`

#### PATCH /payments/:id/mark-failed

**Auth Required: CUSTOMER/STAFF/ADMIN**

**No body required**

**Response:**

```json
{
  "status": 200,
  "message": "Đánh dấu thanh toán thất bại",
  "data": {
    "id": "uuid",
    "status": "FAILED"
  }
}
```

#### GET /payments/by-service/:service_id

**Auth Required: CUSTOMER/STAFF/ADMIN**

**Response:**

```json
{
  "status": 200,
  "message": "Lấy danh sách thanh toán thành công",
  "data": [
    {
      "id": "uuid",
      "serviceId": "uuid",
      "method": "CASH",
      "amount": {
        "amountMinor": 1000000,
        "currency": "VND"
      },
      "status": "PAID",
      "paidAt": "2024-01-01T00:00:00.000Z | null",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

**Note:** Sorted by `createdAt DESC` (most recent first)

**Business Logic:**

- ServiceOrder được coi là **PAID** nếu có ít nhất một Payment với `status = PAID`
- Có thể có nhiều Payment attempts (PENDING, FAILED, PAID)

---

### 10. Reports

#### GET /reports/revenue

**Auth Required: ADMIN**

**Query Params (optional):**

- `startDate`: ISO date string (e.g., `"2024-01-01"`)
- `endDate`: ISO date string (e.g., `"2024-12-31"`)

**Response:**

```json
{
  "status": 200,
  "message": "Lấy báo cáo doanh thu thành công",
  "data": [
    {
      "date": "2024-01-01",
      "totalAmount": {
        "amountMinor": 5000000,
        "currency": "VND"
      },
      "paymentCount": 5
    }
  ]
}
```

**Note:**

- Chỉ tính các Payment với `status = PAID`
- Grouped by day (UTC-based)
- Sorted by date ASC

#### GET /reports/inventory/low-stock

**Auth Required: ADMIN**

**Response:**

```json
{
  "status": 200,
  "message": "Lấy báo cáo kho hàng sắp hết thành công",
  "data": [
    {
      "inventoryId": "uuid",
      "centerId": "uuid",
      "centerName": "string",
      "partId": "uuid",
      "partName": "string",
      "partNumber": "string",
      "quantity": 5,
      "minThreshold": 10
    }
  ]
}
```

**Note:** Chỉ trả về inventory items với `quantity < minThreshold`

---

## Complete Business Flow: Customer → Payment

### 1. Customer Signup/Login

```
POST /auth/signup hoặc POST /auth/login
→ Lưu accessToken từ response.data.accessToken
```

### 2. Customer đăng ký xe

```
POST /vehicles
Body: { vin, model, brand, year }
→ Lưu vehicleId từ response.data.id
```

### 3. Customer tạo Service Request

```
POST /service-requests
Body: { vehicleId, centerId, description }
→ Lưu requestId từ response.data.id
```

### 4. Staff xem và xác nhận Service Request

```
GET /service-requests/my (Customer) hoặc Staff có thể xem tất cả
PATCH /service-requests/:id/status
Body: { status: "CONFIRMED" }
```

### 5. Staff tạo Service Order

```
POST /service-orders
Body: { requestId, checklist (optional) }
→ Lưu serviceId từ response.data.id
```

### 6. Staff phân công Technician

```
PATCH /service-orders/:id/assign-technician
Body: { technicianId, staffId, name, note, startDate, endDate }
→ Tự động tạo WorkOrder
→ Lưu workOrderId từ response.data.workOrder.id
```

**Error Handling:**

- Nếu ServiceOrder status = COMPLETED → `"Nhiệm vụ này đã hoàn thành, hãy phân công vào nhiệm vụ khác"`
- Nếu ServiceOrder status = CANCELLED → Tự động set lại PENDING và tiếp tục

### 7. Technician chấp nhận/từ chối

```
PATCH /service-orders/:id/respond
Body: { status: "ACCEPTED" | "REJECTED" }
→ ACCEPTED → ServiceOrder status = COMPLETED
→ REJECTED → ServiceOrder status = CANCELLED
```

### 8. Technician tạo Work Order (nếu cần thêm task)

```
POST /work-orders
Body: { serviceId, staffId, technicianId, taskName, notes, startedAt, endAt }
```

### 9. Technician cập nhật Work Order status

```
PATCH /work-orders/:id/status
Body: { status: "TODO | DOING | BLOCKED | DONE | CANCELLED" }
```

### 10. Technician sử dụng phụ tùng

```
POST /part-usages
Body: { workId, partId, quantityUsed }
→ Tự động trừ inventory theo ServiceCenter của Technician
```

### 11. Customer thanh toán

```
POST /payments
Body: { serviceId, method, amount: { amountMinor, currency } }
→ Tạo payment với status PENDING
→ Lưu paymentId từ response.data.id
```

### 12. Xác nhận thanh toán

```
PATCH /payments/:id/mark-paid
→ Set status = PAID, paidAt = now()
```

### 13. Kiểm tra thanh toán (optional)

```
GET /payments/by-service/:service_id
→ Xem tất cả payment attempts cho service order
```

---

## Important Notes

### Authentication

- Tất cả API (trừ `/auth/signup` và `/auth/login`) đều yêu cầu Bearer token
- Token được trả về trong response `data.accessToken`
- Lưu token và gửi trong header: `Authorization: Bearer <token>`
- Nếu token hết hạn hoặc invalid → Response `401: "Unauthorized"`
- Nếu không đủ quyền → Response `403: "Forbidden"`

### Error Handling

- Status codes: 200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 500 (Internal Server Error)
- Error message luôn bằng tiếng Việt
- Validation errors có thể là array của messages (join bằng `"; "`)
- Frontend nên handle 401 → Redirect to login page
- Frontend nên handle 403 → Show permission error message

### Money Format

- Luôn dùng `amountMinor` (số tiền tính bằng đồng)
- `currency` mặc định là "VND"
- Ví dụ: 100,000 VND = `{ amountMinor: 100000, currency: "VND" }`
- Display: `amountMinor / 100` để hiển thị với 2 số thập phân (nếu cần)
- Input: `amountMajor * 100` để convert từ major units sang minor units

### Dates

- Tất cả dates được lưu và trả về dạng ISO string (UTC)
- Format: `"2024-01-01T00:00:00.000Z"`
- Frontend nên convert UTC → local timezone để hiển thị
- Date input: Accept ISO string format

### UUIDs

- Tất cả IDs là UUID v4
- Format: `"123e4567-e89b-12d3-a456-426614174000"`
- Validate UUID format trước khi gửi request

### Email Normalization

- Email tự động được normalize (trim + lowercase) khi signup/login
- Frontend có thể normalize trước khi gửi để UX tốt hơn

### VIN Validation

- VIN phải đúng 17 ký tự (chữ và số)
- VIN tự động được normalize (trim + uppercase)
- Frontend nên validate format trước khi submit

### Service Order Payment Status

- ServiceOrder được coi là **PAID** nếu có ít nhất một Payment với `status = PAID`
- Có thể có nhiều Payment attempts (PENDING, FAILED, PAID)
- Use `GET /payments/by-service/:service_id` để kiểm tra payment status

### Inventory Management

- Mỗi ServiceCenter có Inventory riêng cho từng Part
- Low stock: `quantity < minThreshold`
- Part Usage tự động trừ inventory theo ServiceCenter của Technician
- Inventory lookup: `GET /inventory?centerId=xxx&partId=xxx`

### Service Order Assignment Logic

- Nếu ServiceOrder status = `COMPLETED` → Không thể phân công (error: "Nhiệm vụ này đã hoàn thành, hãy phân công vào nhiệm vụ khác")
- Nếu ServiceOrder status = `CANCELLED` → Tự động set lại `PENDING` và tiếp tục phân công
- Khi phân công technician → Tự động tạo WorkOrder

### Technician Response

- Technician chỉ có thể respond với `status: "ACCEPTED" | "REJECTED"`
- ACCEPTED → ServiceOrder status = `COMPLETED`
- REJECTED → ServiceOrder status = `CANCELLED`

---

## Frontend Implementation Checklist

### Setup

- [ ] Setup HTTP client (axios/fetch) với base URL: `http://localhost:3000`
- [ ] Setup token storage (localStorage/sessionStorage)
- [ ] Setup request interceptor để add Bearer token vào header
- [ ] Setup response interceptor để handle errors (401, 403)

### Authentication

- [ ] Implement signup page với validation
- [ ] Implement login page với validation
- [ ] Store token sau login/signup
- [ ] Auto-redirect to login nếu token expired (401)
- [ ] Logout function (clear token)

### Role-based Routing

- [ ] Implement route guards cho CUSTOMER
- [ ] Implement route guards cho STAFF
- [ ] Implement route guards cho TECHNICIAN
- [ ] Implement route guards cho ADMIN
- [ ] Show/hide UI elements based on role

### Vehicle Management

- [ ] Vehicle registration form với VIN validation
- [ ] Vehicle list page
- [ ] Handle duplicate VIN error

### Service Request Flow

- [ ] Create service request form
- [ ] Service request list (Customer view)
- [ ] Service request status update (Staff view)

### Service Order Flow

- [ ] Create service order (Staff)
- [ ] Assign technician form
- [ ] Technician response (accept/reject)
- [ ] Handle assignment errors (COMPLETED status)

### Work Order Flow

- [ ] Create work order
- [ ] Update work order status
- [ ] Work order list view

### Inventory Management

- [ ] Part creation form
- [ ] Inventory creation/update
- [ ] Inventory list với filters (centerId, partId)
- [ ] Low stock alert

### Part Usage

- [ ] Part usage form
- [ ] Handle inventory errors

### Payment Flow

- [ ] Create payment form với Money input
- [ ] Mark payment as paid/failed
- [ ] Payment history by service
- [ ] Check if service order is paid

### Reports

- [ ] Revenue report với date range filter
- [ ] Low stock report
- [ ] Format Money display (amountMinor / 100)
- [ ] Format Date display (UTC → local)

### Common Utilities

- [ ] Money formatter: `formatMoney(amountMinor, currency)` → "100,000 VND"
- [ ] Date formatter: `formatDate(isoString)` → Local timezone display
- [ ] UUID validator
- [ ] Email validator/normalizer
- [ ] VIN validator/normalizer
- [ ] Error message handler (display Vietnamese messages)
- [ ] Loading states
- [ ] Success/Error toast notifications

### Testing

- [ ] Test complete flow: Signup → Vehicle → Service Request → Payment
- [ ] Test error handling (401, 403, 400)
- [ ] Test role-based access
- [ ] Test Money formatting
- [ ] Test Date formatting

---

## Example Frontend Code Snippets

### Axios Setup

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);
```

### Money Formatter

```typescript
function formatMoney(amountMinor: number, currency: string = 'VND'): string {
  const amount = amountMinor / 100;
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

// Usage: formatMoney(100000) → "1,000 ₫"
```

### Date Formatter

```typescript
function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

// Usage: formatDate('2024-01-01T00:00:00.000Z') → "01/01/2024, 07:00"
```

---

## API Testing Examples

### Postman Collection Structure

```
Collection: EV Service Center API
├── Auth
│   ├── POST Signup
│   └── POST Login
├── Vehicles
│   ├── POST Create Vehicle
│   └── GET My Vehicles
├── Service Requests
│   ├── POST Create Request
│   ├── GET My Requests
│   └── PATCH Update Status
├── Service Orders
│   ├── POST Create Order
│   ├── PATCH Assign Technician
│   ├── PATCH Update Status
│   └── PATCH Respond (Technician)
├── Work Orders
│   ├── POST Create Work Order
│   └── PATCH Update Status
├── Parts & Inventory
│   ├── POST Create Part
│   ├── POST Create Inventory
│   ├── PATCH Update Inventory Quantity
│   └── GET Inventory List
├── Part Usage
│   └── POST Create Part Usage
├── Payments
│   ├── POST Create Payment
│   ├── PATCH Mark Paid
│   ├── PATCH Mark Failed
│   └── GET Payments by Service
└── Reports
    ├── GET Revenue Report
    └── GET Low Stock Report
```

---

## Support & Contact

Nếu có thắc mắc về API, vui lòng liên hệ backend team hoặc xem thêm:

- Database Schema: `docs/db/schema.md`
- API Schemas: `docs/api/schemas.md`
- Plan: `.cursor/plan.md`
