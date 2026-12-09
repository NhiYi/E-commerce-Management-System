
import PolicyPage from "@/components/PolicyPage";

export const metadata = {
  title: "Chính sách bảo mật | VietStyle",
};

const sections = [
  {
    title: "Mục đích của chính sách",
    paragraphs: [
      "VietStyle hướng đến việc bảo vệ thông tin cá nhân của người dùng trong quá trình đăng ký tài khoản, mua sắm và sử dụng dịch vụ.",
      "Chính sách này mô tả các nguyên tắc dự kiến về thu thập, sử dụng và bảo vệ dữ liệu cá nhân.",
    ],
  },
  {
    title: "Thông tin có thể được thu thập",
    paragraphs: [
      "Thông tin tài khoản như họ tên và địa chỉ email.",
      "Thông tin giao hàng như số điện thoại và địa chỉ nhận hàng.",
      "Thông tin đơn hàng, lịch sử mua sắm và trạng thái thanh toán.",
      "Thông tin kỹ thuật cần thiết để vận hành website.",
    ],
  },
  {
    title: "Mục đích sử dụng thông tin",
    paragraphs: [
      "Xác thực và quản lý tài khoản người dùng.",
      "Xử lý đơn hàng và hỗ trợ giao hàng.",
      "Hỗ trợ khách hàng và giải quyết yêu cầu liên quan đến giao dịch.",
      "Cải thiện chất lượng hệ thống và trải nghiệm mua sắm.",
    ],
  },
  {
    title: "Bảo mật thông tin thanh toán",
    paragraphs: [
      "Hệ thống sử dụng Stripe để xử lý thông tin thẻ thanh toán.",
      "Thông tin thẻ được nhập thông qua giao diện thanh toán do Stripe cung cấp.",
      "VietStyle không yêu cầu khách hàng gửi số thẻ đầy đủ hoặc mã bảo mật CVC qua email hay biểu mẫu liên hệ.",
    ],
  },
  {
    title: "Chia sẻ thông tin",
    paragraphs: [
      "Thông tin có thể được cung cấp cho các đơn vị hỗ trợ xác thực, thanh toán hoặc giao hàng khi cần thiết để thực hiện dịch vụ.",
      "Việc chia sẻ dữ liệu cần tuân thủ quy định pháp luật và mục đích xử lý đã được thông báo.",
    ],
  },
  {
    title: "Lưu trữ và bảo vệ dữ liệu",
    paragraphs: [
      "Hệ thống hướng đến việc áp dụng các biện pháp xác thực, phân quyền và bảo mật phù hợp.",
      "Thời gian lưu trữ dữ liệu được xác định theo mục đích sử dụng và các nghĩa vụ pháp lý liên quan.",
    ],
  },
  {
    title: "Quyền của người dùng",
    paragraphs: [
      "Người dùng có thể yêu cầu truy cập, chỉnh sửa hoặc thực hiện các quyền liên quan đến dữ liệu cá nhân theo quy định pháp luật.",
      "Các yêu cầu sẽ được tiếp nhận thông qua kênh hỗ trợ chính thức khi hệ thống đi vào vận hành.",
    ],
  },
  {
    title: "Cookie và lưu trữ trình duyệt",
    paragraphs: [
      "Website có thể sử dụng cookie và bộ nhớ trình duyệt để duy trì phiên đăng nhập, giỏ hàng và các thiết lập cần thiết.",
      "Người dùng có thể quản lý dữ liệu lưu trữ thông qua cài đặt trình duyệt.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Chính sách bảo mật"
      description="Tìm hiểu cách VietStyle dự kiến thu thập, sử dụng và bảo vệ thông tin cá nhân của khách hàng."
      sections={sections}
    />
  );
}
