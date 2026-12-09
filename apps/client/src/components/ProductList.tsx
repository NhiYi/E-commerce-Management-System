
import { ProductType } from "@repo/types";
import ProductCard from "./ProductCard";
import Link from "next/link";
import Filter from "./Filter";

type ListParams = "homepage" | "products";

const fetchData = async ({
  category,
  sort,
  search,
  params,
}: {
  category?: string;
  sort?: string;
  search?: string;
  params: ListParams;
}): Promise<ProductType[]> => {
  // Thiết lập tham số tìm kiếm và lọc sản phẩm
  const query = new URLSearchParams();

  if (category && category !== "all") {
    query.set("category", category);
  }

  if (search) {
    query.set("search", search);
  }

  query.set("sort", sort || "newest");

  // Trang chủ chỉ hiển thị 8 sản phẩm
  if (params === "homepage") {
    query.set("limit", "8");
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL}/products?${query.toString()}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      console.error("Lỗi tải sản phẩm:", res.status);
      return [];
    }

    const data = await res.json();

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(
      "Không kết nối được product-service:",
      error
    );

    return [];
  }
};

const ProductList = async ({
  category,
  sort,
  search,
  params,
}: {
  category?: string;
  sort?: string;
  search?: string;
  params: ListParams;
}) => {
  const products = await fetchData({
    category,
    sort,
    search,
    params,
  });

  return (
    <div className="w-full">
      {/* Bộ lọc sản phẩm */}
      {params === "products" && <Filter />}

      {/* Danh sách sản phẩm */}
      {products.length === 0 ? (
        <p className="py-16 text-center text-sm text-gray-500">
          Chưa có sản phẩm nào để hiển thị.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}

      {/* Nút xem tất cả sản phẩm */}
      {params === "homepage" && (
        <div className="flex justify-center mt-10 mb-8">
          <Link
            href={
              category && category !== "all"
                ? `/products?category=${category}`
                : "/products"
            }
            className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#C91F19] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#A81814] hover:shadow-md active:scale-95"
          >
            Xem tất cả sản phẩm

            <span
              aria-hidden="true"
              className="text-lg transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProductList;
