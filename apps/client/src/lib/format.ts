export const formatPrice = (price: number) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);

export const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("vi-VN");

export const orderStatusLabels: Record<string, string> = {
  success: "Thành công",
  failed: "Thất bại",
  pending: "Đang xử lý",
  paid: "Đã thanh toán",
};