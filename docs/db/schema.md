# Database Schema Notes

- Tables: PascalCase (e.g., `User`, `ServiceRequest`).
- Columns: snake_case (e.g., `user_id`, `created_at`).
- Primary keys: `UUIDv4`.
- Dates stored in UTC.
- Enums follow NestJS/TypeScript naming in code, mapped to DB enums:
  - `ServiceRequestStatus`, `ServiceOrderStatus`, `WorkOrderStatus`, `PaymentStatus`, `UserRole`, `ReportType`.

## Money Representation

- Monetary values are stored as minor units (integer) in the database.
  - Examples: `amount_minor`, `unit_price_minor` (INTEGER).
  - Default currency: `VND` (configurable).
- API exposes a Money object shape:
  - `{ amountMinor: number; currency: string }`


