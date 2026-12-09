
import Link from "next/link";

export const metadata = {
  title: "Tin tức & Blog | VietStyle",
  description: "Khám phá xu hướng và bí quyết thời trang.",
};

const articles = [
  {
    id: 1,
    category: "Phong cách",
    title: "5 cách phối áo thun đơn giản và hiện đại",
    description:
      "Kết hợp áo thun với quần jeans, quần dài hoặc áo khoác để tạo nên phong cách trẻ trung.",
    content:
      "Ưu tiên những gam màu trung tính, lựa chọn kích cỡ phù hợp và kết hợp phụ kiện đơn giản để tạo điểm nhấn.",
    color: "bg-stone-100",
    href: "/products?category=t-shirts",
  },
  {
    id: 2,
    category: "Xu hướng",
    title: "Phong cách thời trang tối giản",
    description:
      "Khám phá cách xây dựng tủ đồ tiện dụng với những thiết kế cơ bản.",
    content:
      "Lựa chọn các sản phẩm dễ phối hợp như áo sơ mi, áo thun trơn và quần dài màu trung tính.",
    color: "bg-slate-100",
    href: "/products",
  },
  {
    id: 3,
    category: "Bí quyết",
    title: "Cách lựa chọn quần jeans phù hợp",
    description:
      "Tìm hiểu các kiểu dáng quần jeans phù hợp với nhu cầu sử dụng hằng ngày.",
    content:
      "Quần jeans ống đứng mang lại vẻ gọn gàng, trong khi quần jeans dáng rộng tạo cảm giác thoải mái.",
    color: "bg-blue-50",
    href: "/products?category=jeans",
  },
  {
    id: 4,
    category: "Chăm sóc sản phẩm",
    title: "Bí quyết bảo quản quần áo bền đẹp",
    description:
      "Những lưu ý đơn giản giúp duy trì chất lượng và màu sắc của trang phục.",
    content:
      "Đọc kỹ nhãn hướng dẫn giặt, phân loại quần áo theo màu sắc và hạn chế sử dụng nhiệt độ quá cao.",
    color: "bg-amber-50",
    href: "/products",
  },
  {
    id: 5,
    category: "Phong cách",
    title: "Phối đồ công sở thanh lịch",
    description:
      "Gợi ý trang phục đơn giản, lịch sự và phù hợp với môi trường làm việc.",
    content:
      "Áo sơ mi kết hợp với quần dài và các phụ kiện tối giản là lựa chọn dễ ứng dụng.",
    color: "bg-gray-100",
    href: "/products?category=shirts",
  },
  {
    id: 6,
    category: "Xu hướng",
    title: "Lựa chọn áo khoác cho những ngày se lạnh",
    description:
      "Khám phá các kiểu áo khoác phù hợp với phong cách thường ngày.",
    content:
      "Ưu tiên áo khoác có chất liệu phù hợp với thời tiết, dễ kết hợp cùng các lớp trang phục bên trong.",
    color: "bg-rose-50",
    href: "/products?category=jackets",
  },
];

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-6xl py-10">
      <div className="mb-8 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-red-600">
          Trang chủ
        </Link>
        <span>/</span>
        <span>Tin tức & Blog</span>
      </div>

      <section className="rounded-2xl bg-gray-100 px-6 py-16 text-center">
        <p className="mb-3 text-sm font-semibold tracking-widest text-red-600">
          VIETSTYLE JOURNAL
        </p>

        <h1 className="text-4xl font-bold">
          Tin tức & Blog
        </h1>

        <p className="mt-4 text-gray-600">
          Cảm hứng thời trang và phong cách sống mỗi ngày.
        </p>
      </section>

      <section className="py-12">
        <h2 className="mb-8 text-2xl font-bold">
          Bài viết nổi bật
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="overflow-hidden rounded-xl border border-gray-200 transition hover:shadow-md"
            >
              <div
                className={`flex h-48 items-center justify-center ${article.color}`}
              >
                <span className="text-xl font-bold tracking-widest text-gray-400">
                  VIETSTYLE
                </span>
              </div>

              <div className="p-6">
                <span className="text-xs font-semibold uppercase text-red-600">
                  {article.category}
                </span>

                <h3 className="mb-3 mt-3 text-xl font-semibold">
                  {article.title}
                </h3>

                <p className="text-sm leading-6 text-gray-600">
                  {article.description}
                </p>

                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-red-600">
                    Đọc thêm
                  </summary>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {article.content}
                  </p>
                </details>

                <Link
                  href={article.href}
                  className="mt-5 inline-flex text-sm font-medium text-gray-700 hover:text-red-600"
                >
                  Khám phá sản phẩm →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
