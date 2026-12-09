
import Link from "next/link";
import ProductList from "@/components/ProductList";

export const metadata = {
  title: "Bán chạy nhất | VietStyle",
};

export default function BestSellersPage() {
  return (
    <main className="mx-auto max-w-6xl py-10">
      <div className="mb-8 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-red-600">
          Trang chủ
        </Link>
        <span>/</span>
        <span>Bán chạy nhất</span>
      </div>

      <section className="rounded-2xl bg-gray-100 px-6 py-16 text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest text-red-600">
          VIETSTYLE BEST SELLERS
        </p>

        <h1 className="text-4xl font-bold md:text-5xl">
          Sản phẩm bán chạy nhất
        </h1>

        <p className="mt-5 text-gray-600">
          Khám phá những lựa chọn được khách hàng quan tâm.
        </p>
      </section>

      <section className="py-10">
        <div className="rounded-xl border border-gray-200 p-8 text-center">
          <h2 className="mb-3 text-xl font-semibold">
            Bảng xếp hạng bán chạy
          </h2>

          <p className="text-sm leading-6 text-gray-500">
            Hiện chưa có dữ liệu thống kê bán chạy.
            Bảng xếp hạng sẽ được cập nhật khi chức năng
            thống kê đơn hàng được hoàn thiện.
          </p>
        </div>
      </section>

      <section className="pb-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Sản phẩm gợi ý
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Khám phá các sản phẩm mới tại VietStyle.
          </p>
        </div>

        <ProductList
          params="homepage"
          sort="newest"
        />
      </section>
    </main>
  );
}
