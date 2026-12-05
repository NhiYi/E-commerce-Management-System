import ProductInteraction from "@/components/ProductInteraction";
import { formatPrice } from "@/lib/format";
import { ProductType } from "@repo/types";
import Image from "next/image";

const fetchProduct = async (id: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL}/products/${id}`
  );
  const data: ProductType = await res.json();
  return data;
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const product = await fetchProduct(id);
  return {
    title: product.name,
    description: product.description,
  };
};

const ProductPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ color: string; size: string }>;
}) => {
  const { size, color } = await searchParams;
  const { id } = await params;

  const product = await fetchProduct(id);

  const selectedSize = size || (product.sizes[0] as string);
  const selectedColor = color || (product.colors[0] as string);
  return (
    <div className="flex flex-col gap-4 lg:flex-row md:gap-12 mt-12">
      {/* IMAGE */}
      <div className="w-full lg:w-5/12 relative aspect-[2/3]">
        <Image
          src={
            (product.images as Record<string, string>)?.[selectedColor] || ""
          }
          alt={product.name}
          fill
          className="object-contain rounded-md"
        />
      </div>
      {/* DETAILS */}
      <div className="w-full lg:w-7/12 flex flex-col gap-4">
        <h1 className="text-2xl font-medium">{product.name}</h1>
        <p className="text-gray-500">{product.description}</p>
        <h2 className="text-2xl font-semibold">{formatPrice(product.price)}</h2>
        <ProductInteraction
          product={product}
          selectedSize={selectedSize}
          selectedColor={selectedColor}
        />
        {/* CARD INFO */}
        <div className="flex items-center gap-2 mt-4">
          <Image
            src="/cards.png"
            alt="Thẻ thanh toán"
            width={50}
            height={25}
            className="rounded-md"
          />
          <Image
            src="/stripe.png"
            alt="Stripe"
            width={50}
            height={25}
            className="rounded-md"
          />
        </div>
        <p className="text-gray-500 text-xs">
          Khi nhấn &quot;Thanh toán&quot;, bạn đồng ý với{" "}
          <span className="underline hover:text-black">Điều khoản &amp; Điều kiện</span>{" "}
          và <span className="underline hover:text-black">Chính sách bảo mật</span>{" "}
          của chúng tôi. Bạn ủy quyền cho chúng tôi thu phí theo phương thức
          thanh toán đã chọn với tổng số tiền hiển thị. Mọi giao dịch đều áp
          dụng{" "}
          <span className="underline hover:text-black">Chính sách đổi trả &amp; hoàn tiền</span>.
        </p>
      </div>
    </div>
  );
};

export default ProductPage;