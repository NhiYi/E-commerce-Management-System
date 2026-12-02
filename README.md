# VIETSTYLE - Hệ Thống Quản Lý Thương Mại Điện Tử

**VIETSTYLE** là ứng dụng web thương mại điện tử bán hàng thời trang kết hợp trang quản trị (Admin Dashboard), được xây dựng theo kiến trúc Microservices phục vụ mục đích học tập và đồ án nhóm.

## Thành viên nhóm thực hiện

- **Frontend & Giao diện người dùng (Client/Admin):** [Điền tên của bạn]
- **Backend & Cơ sở dữ liệu:** [Điền tên các thành viên khác]

## Tính năng chính

- **Trang khách hàng (`apps/client`):** Duyệt sản phẩm theo danh mục, lọc/tìm kiếm, chọn màu sắc & kích cỡ, quản lý giỏ hàng, nhập địa chỉ giao hàng, thanh toán thử nghiệm qua Stripe (Test Mode) và theo dõi lịch sử đơn hàng.
- **Trang quản trị (`apps/admin`):** Biểu đồ thống kê đơn hàng, quản lý sản phẩm (thêm/xóa, tải ảnh Cloudinary), quản lý danh mục, đơn hàng và phân quyền người dùng.
- **Hệ thống Microservices:** Tách biệt các dịch vụ Sản phẩm, Đơn hàng, Thanh toán, Xác thực và Email giao tiếp bất đồng bộ qua Apache Kafka.

## Công nghệ sử dụng

- **Frontend:** Next.js, TypeScript, Tailwind CSS, Shadcn UI, Clerk Authentication
- **Backend:** Node.js, Express, Hono, Turborepo, pnpm
- **Cơ sở dữ liệu & Message Broker:** PostgreSQL (Prisma ORM), MongoDB, Apache Kafka
- **Dịch vụ tích hợp (Test Mode):** Stripe, Cloudinary

## Hướng dẫn chạy dự án ở máy cục bộ (Local)

1. Cài đặt các gói phụ thuộc:
   ```bash
   pnpm install
   ```
2. Khởi chạy PostgreSQL và Kafka bằng Docker Desktop.
3. Tạo các file `.env` dựa trên các file `.env.example` tương ứng trong từng service.
4. Khởi tạo bảng dữ liệu Prisma:
   ```bash
   cd packages/product-db && pnpm prisma migrate dev
   ```
5. Chạy đồng thời toàn bộ hệ thống:
   ```bash
   pnpm dev
   ```
