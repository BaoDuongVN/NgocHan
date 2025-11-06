export const API_MESSAGES = {
  // Auth
  SIGNUP_SUCCESS: 'Đăng ký thành công',
  LOGIN_SUCCESS: 'Đăng nhập thành công',
  LOGIN_FAILED: 'Đăng nhập thất bại',

  // Vehicle
  VEHICLE_REGISTER_SUCCESS: 'Đăng ký xe thành công',
  VEHICLE_EXISTS: 'Xe này đã tồn tại',

  // Service Request
  SERVICE_REQUEST_CREATE_SUCCESS: 'Tạo yêu cầu dịch vụ thành công',

  // Service Order
  SERVICE_ORDER_CREATE_SUCCESS: 'Tạo lệnh dịch vụ thành công',
  SERVICE_ORDER_ASSIGN_SUCCESS: 'Phân công kỹ thuật viên thành công',
  SERVICE_ORDER_COMPLETED: 'Nhiệm vụ này đã hoàn thành, hãy phân công vào nhiệm vụ khác',
  SERVICE_ORDER_ACCEPT_SUCCESS: 'Chấp nhận nhiệm vụ thành công',
  SERVICE_ORDER_REJECT_SUCCESS: 'Từ chối nhiệm vụ thành công',

  // Work Order
  WORK_ORDER_CREATE_SUCCESS: 'Tạo nhiệm vụ thành công',
  WORK_ORDER_UPDATE_STATUS_SUCCESS: 'Cập nhật trạng thái nhiệm vụ thành công',

  // Part
  PART_CREATE_SUCCESS: 'Tạo phụ tùng thành công',

  // Inventory
  INVENTORY_CREATE_SUCCESS: 'Tạo kho hàng thành công',
  INVENTORY_UPDATE_QUANTITY_SUCCESS: 'Cập nhật số lượng kho hàng thành công',

  // Part Usage
  PART_USAGE_CREATE_SUCCESS: 'Ghi nhận sử dụng phụ tùng thành công',
  PART_USAGE_INSUFFICIENT: 'Số lượng trong kho không đủ',

  // Payment
  PAYMENT_CREATE_SUCCESS: 'Tạo thanh toán thành công',
  PAYMENT_MARK_PAID_SUCCESS: 'Đánh dấu thanh toán thành công',
  PAYMENT_MARK_FAILED_SUCCESS: 'Đánh dấu thanh toán thất bại',

  // Report
  REPORT_REVENUE_SUCCESS: 'Lấy báo cáo doanh thu thành công',
  REPORT_LOW_STOCK_SUCCESS: 'Lấy báo cáo kho hàng sắp hết thành công',
} as const;

export const DEFAULT_PAGINATION = {
  PAGE: 1,
  LIMIT: 20,
} as const;

