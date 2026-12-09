
import Link from "next/link";

export const metadata = {
  title: "Giới thiệu | VietStyle",
  description: "Tìm hiểu về thương hiệu thời trang VietStyle.",
};

const values = [
  {
    number: "01",
    title: "Chất lượng",
    description:
      "Hướng đến những sản phẩm có chất liệu phù hợp, thoải mái và tiện dụng trong cuộc sống hằng ngày.",
  },
  {
    number: "02",
    title: "Phong cách",
    description:
      "Thiết kế đơn giản, hiện đại, dễ phối đồ và phù hợp với nhiều hoàn cảnh.",
  },
  {
    number: "03",
    title: "Trải nghiệm",
    description:
      "Xây dựng trải nghiệm mua sắm trực tuyến thuận tiện, dễ sử dụng và minh bạch.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl py-10">
      {/* Breadcrumb */}
      <div className="mb-8 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-red-600">
          Trang chủ
        </Link>
        <span>/</span>
        <span>Giới thiệu</span>
      </div>

      {/* Banner */}
      <section className="rounded-2xl bg-gray-100 px-6 py-20 text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest text-red-600">
          VỀ CHÚNG TÔI
        </p>

        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          VIETSTYLE
        </h1>

        <p className="mt-5 text-lg text-gray-600">
          Thời trang Việt, phong cách của bạn.
        </p>
      </section>

      {/* Giới thiệu */}
      <section className="mx-auto max-w-3xl py-14 text-center">
        <h2 className="mb-6 text-2xl font-bold">
          Câu chuyện VietStyle
        </h2>

        <p className="leading-8 text-gray-600">
          VietStyle là nền tảng mua sắm thời trang trực
          tuyến hướng đến phong cách đơn giản, hiện đại
          và tiện dụng. Chúng tôi mong muốn mang đến
          những lựa chọn thời trang phù hợp với nhu cầu
          và phong cách sống của người Việt.
        </p>

        <p className="mt-5 leading-8 text-gray-600">
          Với các danh mục áo thun, áo sơ mi, áo khoác,
          quần jeans, quần dài và phụ kiện, VietStyle
          hướng đến trải nghiệm mua sắm thuận tiện
          trên nhiều thiết bị.
        </p>
      </section>

      {/* Giá trị cốt lõi */}
      <section className="py-8">
        <h2 className="mb-8 text-center text-2xl font-bold">
          Giá trị cốt lõi
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-gray-200 p-8"
            >
              <span className="text-3xl font-bold text-red-600">
                {item.number}
              </span>

              <h3 className="mb-3 mt-5 text-xl font-semibold">
                {item.title}
              </h3>

              <p className="leading-7 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tầm nhìn và sứ mệnh */}
      <section className="grid gap-6 py-10 md:grid-cols-2">
        <div className="rounded-xl bg-gray-100 p-8">
          <h2 className="mb-4 text-xl font-bold">
            Tầm nhìn
          </h2>

          <p className="leading-7 text-gray-600">
            Xây dựng nền tảng thương mại điện tử thời
            trang hiện đại, dễ tiếp cận và phù hợp với
            thị trường Việt Nam.
          </p>
        </div>

        <div className="rounded-xl bg-gray-100 p-8">
          <h2 className="mb-4 text-xl font-bold">
            Sứ mệnh
          </h2>

          <p className="leading-7 text-gray-600">
            Mang đến trải nghiệm lựa chọn và mua sắm
            thời trang trực tuyến thuận tiện, đồng thời
            không ngừng cải thiện chất lượng dịch vụ.
          </p>
        </div>
      </section>

      <section className="py-10 text-center">
        <h2 className="mb-6 text-2xl font-bold">
          Khám phá phong cách của bạn
        </h2>

        <Link
          href="/products"
          className="inline-flex rounded-lg bg-[#C91F19] px-8 py-3 font-semibold text-white hover:bg-[#A81814]"
        >
          Khám phá sản phẩm →
        </Link>
      </section>
    </main>
  );
}
