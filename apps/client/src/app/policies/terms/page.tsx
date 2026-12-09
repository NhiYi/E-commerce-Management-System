
import PolicyPage from "@/components/PolicyPage";

export const metadata = {
  title: "Điều khoản sử dụng | VietStyle",
};

const sections = [
  {
    title: "Giới thiệu",
    paragraphs: [
      "Các điều khoản sử dụng quy định những nguyên tắc cơ bản khi truy cập và sử dụng website VietStyle.",
      "VietStyle hiện là hệ thống thương mại điện tử đang được phát triển và kiểm thử.",
    ],
  },
  {
    title: "Tài khoản người dùng",
    paragraphs: [
      "Người dùng cần cung cấp thông tin chính xác khi đăng ký tài khoản và thực hiện đặt hàng.",
      "Người dùng có trách nhiệm bảo mật thông tin đăng nhập và thông báo khi phát hiện dấu hiệu truy cập trái phép.",
    ],
  },
  {
    title: "Thông tin sản phẩm",
    paragraphs: [
      "Website cung cấp thông tin về tên sản phẩm, mô tả, giá bán, kích cỡ và màu sắc.",
      "Hình ảnh và màu sắc sản phẩm có thể khác biệt tùy thuộc vào thiết bị hiển thị.",
      "Dữ liệu trong môi trường kiểm thử có thể là dữ liệu minh họa.",
    ],
  },
  {
    title: "Giá bán và đặt hàng",
    paragraphs: [
      "Giá sản phẩm được hiển thị bằng Việt Nam đồng (VND).",
      "Thông tin giá bán cần được xác nhận lại tại thời điểm thanh toán.",
      "Khách hàng cần kiểm tra thông tin sản phẩm và địa chỉ giao hàng trước khi xác nhận đơn hàng.",
    ],
  },
  {
    title: "Thanh toán",
    paragraphs: [
      "Website tích hợp Stripe để xử lý thanh toán trực tuyến.",
      "Trong môi trường kiểm thử, khách hàng chỉ sử dụng thông tin thẻ kiểm thử do Stripe cung cấp.",
      "Trạng thái thanh toán được xác nhận dựa trên dữ liệu từ hệ thống thanh toán.",
    ],
  },
  {
    title: "Giao hàng và đổi trả",
    paragraphs: [
      "Thông tin giao hàng, thời gian xử lý và chi phí vận chuyển sẽ được công bố khi dịch vụ được triển khai chính thức.",
      "Các yêu cầu đổi trả được xem xét theo chính sách đổi trả và quy định pháp luật áp dụng.",
    ],
  },
  {
    title: "Hành vi không được phép",
    paragraphs: [
      "Không sử dụng website để thực hiện hành vi gian lận hoặc giao dịch trái pháp luật.",
      "Không truy cập trái phép, phá hoại hoặc gây gián đoạn hoạt động của hệ thống.",
      "Không sử dụng trái phép thông tin cá nhân hoặc tài khoản của người khác.",
    ],
  },
  {
    title: "Quyền sở hữu nội dung",
    paragraphs: [
      "Nội dung, thiết kế và tài nguyên trên website được sử dụng theo quyền sở hữu hoặc quyền sử dụng tương ứng.",
      "Việc sao chép hoặc sử dụng tài nguyên của bên thứ ba cần tuân thủ các điều kiện cấp phép liên quan.",
    ],
  },
  {
    title: "Thay đổi điều khoản",
    paragraphs: [
      "Các điều khoản có thể được cập nhật để phù hợp với quá trình phát triển hệ thống và quy định pháp luật.",
      "Phiên bản chính thức sẽ được công bố trước khi website triển khai hoạt động thương mại thực tế.",
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      title="Điều khoản sử dụng"
      description="Các nguyên tắc và điều kiện khi sử dụng website thương mại điện tử VietStyle."
      sections={sections}
    />
  );
}
