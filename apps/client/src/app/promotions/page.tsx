
import Link from "next/link";
import ProductList from "@/components/ProductList";

export const metadata = {
  title: "Khuyến mãi | VietStyle",
};

export default function PromotionsPage() {
  return (
    <main className="mx-auto max-w-6xl py-10">
      <div className="mb-8 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-red-600">
          Trang chủ
        </Link>
        <span>/</span>
        <span>Khuyến mãi</span>
      </div>

      <section className="rounded-2xl bg-[#C91F19] px-6 py-20 text-center text-white">
        <p className="mb-4 text-sm font-semibold tracking-widest">
          VIETSTYLE SPECIAL OFFERS
        </p>

        <h1 className="text-4xl font-bold md:text-5xl">
          Ưu đãi & Khuyến mãi
        </h1>

        <p className="mt-5 text-lg text-red-100">
          Khám phá những chương trình ưu đãi từ VietStyle.
        </p>
      </section>

      <section className="py-12">
        <div className="rounded-xl border border-gray-200 p-10 text-center">
          <h2 className="mb-3 text-xl font-semibold">
            Chưa có chương trình khuyến mãi
          </h2>

          <p className="text-gray-500">
            Các chương trình ưu đãi sẽ được cập nhật
            tại đây khi có thông tin chính thức.
          </p>
        </div>
      </section>

      <section className="pb-10">
        <h2 className="mb-8 text-2xl font-bold">
          Có thể bạn quan tâm
        </h2>

        <ProductList
          params="homepage"
          sort="newest"
        />
      </section>
    </main>
  );
}
