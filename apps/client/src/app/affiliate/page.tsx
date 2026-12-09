
import Link from "next/link";

export const metadata = {
  title: "Chương trình cộng tác viên | VietStyle",
};

const benefits = [
  {
    title: "Làm việc linh hoạt",
    description:
      "Chủ động lựa chọn thời gian và hình thức giới thiệu sản phẩm.",
  },
  {
    title: "Sản phẩm đa dạng",
    description:
      "Khám phá nhiều danh mục thời trang phù hợp với nhu cầu khách hàng.",
  },
  {
    title: "Hỗ trợ cộng tác viên",
    description:
      "Định hướng cung cấp thông tin sản phẩm và tài liệu hỗ trợ quảng bá.",
  },
];

const steps = [
  {
    number: "01",
    title: "Đăng ký tham gia",
    description:
      "Cung cấp thông tin đăng ký khi chương trình chính thức mở.",
  },
  {
    number: "02",
    title: "Xét duyệt thông tin",
    description:
      "Thông tin đăng ký được tiếp nhận và xem xét.",
  },
  {
    number: "03",
    title: "Giới thiệu sản phẩm",
    description:
      "Chia sẻ sản phẩm VietStyle thông qua các kênh phù hợp.",
  },
  {
    number: "04",
    title: "Nhận quyền lợi",
    description:
      "Quyền lợi được xác định theo chính sách chính thức của chương trình.",
  },
];

export default function AffiliatePage() {
  return (
    <main className="mx-auto max-w-6xl py-10">
      <div className="mb-8 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-red-600">
          Trang chủ
        </Link>
        <span>/</span>
        <span>Chương trình cộng tác viên</span>
      </div>

      <section className="rounded-2xl bg-gray-900 px-6 py-20 text-center text-white">
        <p className="mb-4 text-sm font-semibold tracking-widest text-red-400">
          VIETSTYLE PARTNER
        </p>

        <h1 className="text-4xl font-bold">
          Đồng hành cùng VietStyle
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-300">
          Kết nối đam mê thời trang và cơ hội phát triển
          cùng chương trình cộng tác viên VietStyle.
        </p>

        <div className="mt-8 inline-flex rounded-lg bg-white/10 px-6 py-3 text-sm">
          Chương trình đang được xây dựng
        </div>
      </section>

      <section className="py-14">
        <h2 className="mb-8 text-center text-2xl font-bold">
          Quyền lợi dự kiến
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 p-8"
            >
              <h3 className="mb-3 text-xl font-semibold">
                {item.title}
              </h3>

              <p className="leading-7 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-gray-100 p-8 md:p-12">
        <h2 className="mb-8 text-center text-2xl font-bold">
          Quy trình tham gia dự kiến
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number}>
              <span className="text-3xl font-bold text-red-600">
                {step.number}
              </span>

              <h3 className="mb-3 mt-4 font-semibold">
                {step.title}
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 text-center">
        <h2 className="mb-4 text-2xl font-bold">
          Bạn muốn tìm hiểu thêm?
        </h2>

        <p className="mb-6 text-gray-600">
          Theo dõi thông tin cập nhật về chương trình.
        </p>

        <Link
          href="/contact"
          className="inline-flex rounded-lg bg-[#C91F19] px-8 py-3 font-semibold text-white hover:bg-[#A81814]"
        >
          Thông tin liên hệ
        </Link>
      </section>
    </main>
  );
}
