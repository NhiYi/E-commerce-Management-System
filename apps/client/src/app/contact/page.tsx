
import Link from "next/link";

export const metadata = {
  title: "Liên hệ | VietStyle",
  description: "Thông tin liên hệ và hỗ trợ khách hàng VietStyle.",
};

const supportItems = [
  {
    title: "Tư vấn sản phẩm",
    description:
      "Hỗ trợ lựa chọn sản phẩm, màu sắc, kích cỡ và chất liệu phù hợp.",
  },
  {
    title: "Hỗ trợ đơn hàng",
    description:
      "Hỗ trợ kiểm tra thông tin và trạng thái đơn hàng của bạn.",
  },
  {
    title: "Đổi trả sản phẩm",
    description:
      "Hướng dẫn quy trình đổi trả và xử lý các vấn đề liên quan đến sản phẩm.",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl py-10">
      <div className="mb-8 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-red-600">
          Trang chủ
        </Link>
        <span>/</span>
        <span>Liên hệ</span>
      </div>

      <section className="rounded-2xl bg-gray-100 px-6 py-16 text-center">
        <p className="mb-3 text-sm font-semibold tracking-widest text-red-600">
          CUSTOMER SERVICE
        </p>

        <h1 className="text-4xl font-bold">
          Liên hệ với VietStyle
        </h1>

        <p className="mt-4 text-gray-600">
          Chúng tôi luôn mong muốn lắng nghe và hỗ trợ bạn.
        </p>
      </section>

      <section className="grid gap-8 py-12 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-2xl font-bold">
            Hỗ trợ khách hàng
          </h2>

          <div className="space-y-4">
            {supportItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 p-6"
              >
                <h3 className="mb-2 font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 p-8">
          <h2 className="mb-6 text-2xl font-bold">
            Thông tin liên hệ
          </h2>

          <div className="space-y-5 text-sm text-gray-600">
            <div>
              <h3 className="font-semibold text-gray-900">
                Thương hiệu
              </h3>
              <p className="mt-2">VIETSTYLE</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Email hỗ trợ
              </h3>
              <p className="mt-2">Đang cập nhật</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Hotline
              </h3>
              <p className="mt-2">Đang cập nhật</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Địa chỉ
              </h3>
              <p className="mt-2">Đang cập nhật</p>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-gray-100 p-5">
            <h3 className="font-semibold">
              Bạn cần kiểm tra đơn hàng?
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Truy cập lịch sử đơn hàng để xem thông tin
              các sản phẩm đã đặt.
            </p>

            <Link
              href="/orders"
              className="mt-4 inline-flex rounded-lg bg-[#C91F19] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A81814]"
            >
              Xem đơn hàng
            </Link>
          </div>
        </div>
      </section>

      <section className="rounded-xl bg-gray-100 p-8">
        <h2 className="mb-5 text-xl font-bold">
          Thông tin hữu ích
        </h2>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/policies/return"
            className="rounded-lg border bg-white px-5 py-3 text-sm hover:text-red-600"
          >
            Chính sách đổi trả
          </Link>

          <Link
            href="/policies/privacy"
            className="rounded-lg border bg-white px-5 py-3 text-sm hover:text-red-600"
          >
            Chính sách bảo mật
          </Link>

          <Link
            href="/policies/terms"
            className="rounded-lg border bg-white px-5 py-3 text-sm hover:text-red-600"
          >
            Điều khoản sử dụng
          </Link>
        </div>
      </section>
    </main>
  );
}
