
import PolicyPage from "@/components/PolicyPage";

export const metadata = {
  title: "Chính sách đổi trả | VietStyle",
};

const sections = [
  {
    title: "Phạm vi áp dụng",
    paragraphs: [
      "Chính sách đổi trả dự kiến áp dụng đối với các sản phẩm được đặt mua trực tiếp trên website VietStyle.",
      "Khách hàng cần cung cấp thông tin đơn hàng để xác minh yêu cầu đổi trả.",
    ],
  },
  {
    title: "Thời gian đổi trả",
    paragraphs: [
      "Thời gian tiếp nhận yêu cầu đổi trả dự kiến là 7 ngày kể từ ngày khách hàng nhận được sản phẩm.",
      "Thời hạn chính thức và các trường hợp ngoại lệ sẽ được công bố khi hệ thống vận hành thực tế.",
    ],
  },
  {
    title: "Điều kiện đổi trả",
    paragraphs: [
      "Sản phẩm còn nguyên tem, nhãn và phụ kiện đi kèm.",
      "Sản phẩm chưa qua sử dụng, giặt hoặc sửa chữa.",
      "Sản phẩm giao sai mẫu mã, kích cỡ, màu sắc hoặc có lỗi từ nhà cung cấp sẽ được xem xét xử lý.",
    ],
  },
  {
    title: "Trường hợp không đủ điều kiện",
    paragraphs: [
      "Sản phẩm bị hư hỏng do sử dụng hoặc bảo quản không đúng hướng dẫn.",
      "Sản phẩm đã bị thay đổi tình trạng ban đầu, trừ trường hợp có lỗi cần được xác minh.",
      "Các trường hợp ngoại lệ được xem xét theo quy định pháp luật và chính sách áp dụng tại thời điểm mua hàng.",
    ],
  },
  {
    title: "Quy trình đổi trả",
    paragraphs: [
      "Bước 1: Kiểm tra thông tin và mã đơn hàng.",
      "Bước 2: Gửi yêu cầu đổi trả kèm lý do và hình ảnh sản phẩm.",
      "Bước 3: Chờ xác nhận điều kiện đổi trả.",
      "Bước 4: Gửi lại sản phẩm theo hướng dẫn.",
      "Bước 5: Nhận sản phẩm thay thế hoặc kết quả hoàn tiền.",
    ],
  },
  {
    title: "Chi phí đổi trả",
    paragraphs: [
      "Chi phí vận chuyển được xác định dựa trên nguyên nhân đổi trả và chính sách áp dụng.",
      "Trường hợp giao sai sản phẩm hoặc sản phẩm có lỗi từ nhà cung cấp sẽ được ưu tiên hỗ trợ.",
    ],
  },
  {
    title: "Hoàn tiền",
    paragraphs: [
      "Yêu cầu hoàn tiền được xem xét sau khi sản phẩm hoàn trả được kiểm tra và xác nhận.",
      "Thời gian hoàn tiền phụ thuộc vào phương thức thanh toán và đơn vị cung cấp dịch vụ thanh toán.",
    ],
  },
];

export default function ReturnPolicyPage() {
  return (
    <PolicyPage
      title="Chính sách đổi trả"
      description="Thông tin về điều kiện, quy trình đổi trả và hoàn tiền sản phẩm tại VietStyle."
      sections={sections}
    />
  );
}
