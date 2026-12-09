
"use client";

import useCartStore from "@/stores/cartStore";
import { formatPrice } from "@/lib/format";
import { ProductType } from "@repo/types";
import { ShoppingCart, ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";

const colorNames: Record<string, string> = {
  black: "Đen",
  white: "Trắng",
  gray: "Xám",
  green: "Xanh lá",
  blue: "Xanh dương",
  lightblue: "Xanh nhạt",
  navy: "Xanh navy",
  beige: "Be",
  brown: "Nâu",
  pink: "Hồng",
  purple: "Tím",
  red: "Đỏ",
  orange: "Cam",
  olive: "Xanh olive",
  ivory: "Trắng ngà",
  peachpuff: "Hồng đào",
};

const ProductCard = ({
  product,
}: {
  product: ProductType;
}) => {
  const [productTypes, setProductTypes] = useState({
    size: product.sizes?.[0] || "",
    color: product.colors?.[0] || "",
  });

  const [failedImage, setFailedImage] = useState("");

  const { addToCart } = useCartStore();

  const images =
    (product.images as Record<string, string>) || {};

  const selectedImage =
    images[productTypes.color] || "";

  const isPlaceholder =
    !selectedImage ||
    /vietstyle-.*\.svg/i.test(selectedImage) ||
    selectedImage.includes("cloudinary.com/demo");

  const isAllowedImage =
    (
      selectedImage.startsWith("/") &&
      !selectedImage.startsWith("//")
    ) ||
    selectedImage.startsWith(
      "https://res.cloudinary.com/"
    );

  const hasValidImage =
    !isPlaceholder &&
    isAllowedImage &&
    failedImage !== selectedImage;

  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductTypes((prev) => ({
      ...prev,
      [type]: value,
    }));

    if (type === "color") {
      setFailedImage("");
    }
  };

  const handleAddToCart = () => {
    if (
      !productTypes.size ||
      !productTypes.color
    ) {
      toast.error(
        "Vui lòng chọn kích cỡ và màu sắc"
      );
      return;
    }

    addToCart({
      ...product,
      quantity: 1,
      selectedSize: productTypes.size,
      selectedColor: productTypes.color,
    });

    toast.success(
      "Đã thêm sản phẩm vào giỏ hàng"
    );
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg">

      {/* HÌNH ẢNH */}
      <Link href={`/products/${product.id}`}>
        <div className="relative flex aspect-[2/3] items-center justify-center overflow-hidden bg-[#F5F5F5]">

          {hasValidImage ? (
            <Image
              src={selectedImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              onError={() =>
                setFailedImage(selectedImage)
              }
            />
          ) : (
            <div className="flex flex-col items-center gap-3 p-5 text-center">

              <ImageOff className="h-10 w-10 text-gray-300" />

              <p className="text-xs font-medium tracking-widest text-gray-400">
                VIETSTYLE
              </p>

              <p className="text-xs text-gray-400">
                Hình ảnh đang cập nhật
              </p>
            </div>
          )}

        </div>
      </Link>

      {/* THÔNG TIN SẢN PHẨM */}
      <div className="flex flex-1 flex-col gap-4 p-4">

        {/* TÊN */}
        <Link
          href={`/products/${product.id}`}
          className="line-clamp-2 font-semibold text-gray-900 transition hover:text-[#C91F19]"
        >
          {product.name}
        </Link>

        {/* MÔ TẢ */}
        <p className="line-clamp-2 text-sm text-gray-500">
          {product.shortDescription}
        </p>

        {/* KÍCH CỠ */}
        <div className="flex flex-wrap items-start gap-4 text-xs">

          <div className="flex flex-col gap-2">
            <span className="text-gray-500">
              Kích cỡ
            </span>

            <select
              aria-label={`Kích cỡ ${product.name}`}
              value={productTypes.size}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 outline-none focus:border-red-500"
              onChange={(event) =>
                handleProductType({
                  type: "size",
                  value: event.target.value,
                })
              }
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* MÀU SẮC */}
          <div className="flex flex-col gap-2">

            <span className="text-gray-500">
              Màu sắc
            </span>

            <div className="flex flex-wrap items-center gap-2">

              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  title={colorNames[color] || color}
                  aria-label={
                    colorNames[color] || color
                  }
                  aria-pressed={
                    productTypes.color === color
                  }
                  onClick={() =>
                    handleProductType({
                      type: "color",
                      value: color,
                    })
                  }
                  className={`cursor-pointer rounded-full border p-[2px] transition ${
                    productTypes.color === color
                      ? "border-[#C91F19] ring-1 ring-[#C91F19]"
                      : "border-gray-200 hover:border-gray-500"
                  }`}
                >
                  <span
                    className="block h-4 w-4 rounded-full border border-black/5"
                    style={{
                      backgroundColor: color,
                    }}
                  />
                </button>
              ))}

            </div>
          </div>

        </div>

        {/* GIÁ VÀ GIỎ HÀNG */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

          <p className="text-base font-bold text-[#C91F19]">
            {formatPrice(product.price)}
          </p>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={
              !productTypes.size ||
              !productTypes.color
            }
            className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-xs font-medium transition hover:border-[#C91F19] hover:bg-[#C91F19] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" />

            Thêm vào giỏ
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;
