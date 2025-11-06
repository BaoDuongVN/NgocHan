# API Schemas

## Money

```json
{
  "amountMinor": 125000,
  "currency": "VND"
}
```

- `amountMinor`: integer, non-negative.
- `currency`: 3-letter ISO 4217.

## Enums (TypeScript names)

- `ServiceRequestStatus`: `PENDING`, `CONFIRMED`, `REJECTED`
- `ServiceOrderStatus`: `PENDING`, `COMPLETED`, `CANCELLED`
- `WorkOrderStatus`: `TODO`, `DOING`, `BLOCKED`, `DONE`, `CANCELLED`
- `PaymentStatus`: `PENDING`, `PAID`, `FAILED`
- `UserRole`: `CUSTOMER`, `ADMIN`, `STAFF`, `TECHNICIAN`
- `ReportType`: `REVENUE`, `INVENTORY`


