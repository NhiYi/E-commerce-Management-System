
"use client";

import { Search, X, Loader2, ImageOff } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

type SearchProduct = {
  id: number;
  name: string;
  price: number;
  shortDescription?: string;
  colors: string[];
  images: Record<string, string>;
};

const PRODUCT_SERVICE_URL = (
  process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

// Chuẩn hóa tiếng Việt để hỗ trợ tìm kiếm không dấu
const normalizeText = (text: string) => {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
};

// Lấy hình ảnh đại diện của sản phẩm
const getProductImage = (product: SearchProduct) => {
  const image =
    (product.colors?.[0] ? product.images?.[product.colors[0]] : undefined) ||
    Object.values(product.images || {})[0];

  if (!image) return null;

  if (
    image.includes("vietstyle-") &&
    image.endsWith(".svg")
  ) {
    return null;
  }

  if (image.includes("cloudinary.com/demo")) {
    return null;
  }

  if (
    image.startsWith("/") &&
    !image.startsWith("//")
  ) {
    return image;
  }

  try {
    const url = new URL(image);

    if (
      url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com"
    ) {
      return image;
    }
  } catch {
    return null;
  }

  return null;
};

const SearchProductImage = ({
  product,
}: {
  product: SearchProduct;
}) => {
  const [failed, setFailed] = useState(false);
  const image = getProductImage(product);

  return (
    <div className="relative flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-100">
      {image && !failed ? (
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="56px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <ImageOff className="h-5 w-5 text-gray-400" />
      )}
    </div>
  );
};

const SearchBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(
    searchParams.get("search") || ""
  );

  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Đồng bộ từ khóa với URL
  useEffect(() => {
    setValue(searchParams.get("search") || "");
  }, [searchParams]);

  // Đóng gợi ý khi nhấn bên ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Tìm kiếm sản phẩm sau khi người dùng ngừng nhập
  useEffect(() => {
    const keyword = value.trim();

    if (keyword.length < 2 || !isOpen) {
      setProducts([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError("");
    setProducts([]);

    const timeout = setTimeout(async () => {
      try {
        const response = await fetch(
          `${PRODUCT_SERVICE_URL}/products?limit=100`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Không thể tải dữ liệu sản phẩm");
        }

        const data = await response.json();

        const productList: SearchProduct[] = Array.isArray(data)
          ? data
          : Array.isArray(data.value)
            ? data.value
            : [];

        const normalizedKeyword = normalizeText(keyword);

        const filteredProducts = productList
          .filter((product) => {
            const name = normalizeText(product.name || "");

            const description = normalizeText(
              product.shortDescription || ""
            );

            return (
              name.includes(normalizedKeyword) ||
              description.includes(normalizedKeyword)
            );
          })
          .sort((a, b) => {
            const aMatch = normalizeText(a.name).startsWith(
              normalizedKeyword
            );

            const bMatch = normalizeText(b.name).startsWith(
              normalizedKeyword
            );

            return Number(bMatch) - Number(aMatch);
          })
          .slice(0, 6);

        if (!controller.signal.aborted) {
          setProducts(filteredProducts);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Lỗi tìm kiếm sản phẩm:", err);

          setError(
            "Không thể kết nối dữ liệu sản phẩm. Vui lòng thử lại."
          );

          setProducts([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [value, isOpen]);

  // Chuyển đến trang kết quả tìm kiếm
  const handleSearch = () => {
    const keyword = value.trim();

    if (!keyword) {
      inputRef.current?.focus();
      return;
    }

    const params = new URLSearchParams();

    params.set("search", keyword);

    setIsOpen(false);
    inputRef.current?.blur();

    router.push(`/products?${params.toString()}`);
  };

  // Xóa từ khóa
  const handleClear = () => {
    setValue("");
    setProducts([]);
    setError("");
    setLoading(false);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-w-0 md:w-[320px] lg:w-[380px]"
    >
      {/* Thanh tìm kiếm */}
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          handleSearch();
        }}
        className="flex w-full items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5 transition focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500"
      >
        <button
          type="submit"
          aria-label="Tìm kiếm sản phẩm"
          className="shrink-0 text-gray-500 hover:text-red-600"
        >
          <Search className="h-5 w-5" />
        </button>

        <input
          ref={inputRef}
          id="search"
          type="search"
          autoComplete="off"
          aria-label="Nhập tên sản phẩm"
          aria-expanded={isOpen && value.trim().length >= 2}
          placeholder="Tìm kiếm sản phẩm..."
          value={value}
          className="w-full min-w-0 bg-transparent text-sm outline-none [&::-webkit-search-cancel-button]:appearance-none"
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setValue(event.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setIsOpen(false);
            }
          }}
        />

        {value && (
          <button
            type="button"
            aria-label="Xóa từ khóa"
            onClick={handleClear}
            className="shrink-0 text-gray-400 hover:text-red-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {/* Danh sách sản phẩm gợi ý */}
      {isOpen && value.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
          <div className="border-b border-gray-100 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Sản phẩm gợi ý
            </p>
          </div>

          {/* Đang tìm kiếm */}
          {loading && (
            <div className="flex items-center justify-center gap-2 px-4 py-8 text-sm text-gray-500">
              <Loader2 className="h-5 w-5 animate-spin text-red-600" />
              Đang tìm kiếm...
            </div>
          )}

          {/* Lỗi kết nối */}
          {!loading && error && (
            <div className="px-4 py-6 text-center text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Không có kết quả */}
          {!loading && !error && products.length === 0 && (
            <div className="px-4 py-8 text-center">
              <Search className="mx-auto mb-3 h-8 w-8 text-gray-300" />

              <p className="text-sm font-medium text-gray-700">
                Không tìm thấy sản phẩm
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Hãy thử tìm kiếm bằng từ khóa khác.
              </p>
            </div>
          )}

          {/* Kết quả tìm kiếm */}
          {!loading && !error && products.length > 0 && (
            <>
              <div className="max-h-[420px] overflow-y-auto">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 transition hover:bg-gray-50"
                  >
                    <SearchProductImage product={product} />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-medium text-gray-900">
                        {product.name}
                      </h3>

                      {product.shortDescription && (
                        <p className="mt-1 truncate text-xs text-gray-500">
                          {product.shortDescription}
                        </p>
                      )}

                      <p className="mt-1 text-sm font-semibold text-[#C91F19]">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSearch}
                className="w-full px-4 py-4 text-center text-sm font-semibold text-[#C91F19] transition hover:bg-red-50"
              >
                Xem tất cả kết quả tìm kiếm →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
