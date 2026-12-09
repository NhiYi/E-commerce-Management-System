
// Định dạng giá tiền Việt Nam
export const formatPrice = (price: number): string => {
  if (!Number.isFinite(price)) {
    return "Không hợp lệ";
  }

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// Định dạng ngày tháng theo Việt Nam
export const formatDate = (date: string | Date): string => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Không xác định";
  }

  return parsedDate.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });
};

// Định dạng ngày và giờ
export const formatDateTime = (
  date: string | Date
): string => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Không xác định";
  }

  return parsedDate.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Ho_Chi_Minh",
  });
};

// Việt hóa trạng thái đơn hàng
export const orderStatusLabels: Record<string, string> = {
  pending: "Chờ xử lý",
  processing: "Đang xử lý",
  success: "Thành công",
  failed: "Thất bại",
  paid: "Đã thanh toán",
  unpaid: "Chưa thanh toán",
  cancelled: "Đã hủy",
  refunded: "Đã hoàn tiền",
  shipping: "Đang giao hàng",
  delivered: "Đã giao hàng",
};

// Lấy tên trạng thái đơn hàng
export const formatOrderStatus = (status: string): string => {
  return orderStatusLabels[status] ?? "Không xác định";
};
