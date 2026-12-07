import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HeroBanner = () => {
  return (
    <section className="relative mb-12 overflow-hidden rounded-2xl bg-gradient-to-r from-[#a81812] via-[#DA251D] to-[#ef4a3a] min-h-[220px] sm:aspect-[3/1]">
      {/* Hình khối vàng phía sau giày */}
      <svg
        className="absolute bottom-0 right-0 h-full w-[60%]"
        viewBox="0 0 1000 576"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 576 C 60 380, 240 300, 420 330 C 600 360, 720 220, 1000 170 V576 Z"
          fill="#FFCD00"
        />
      </svg>
      <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full bg-white/5" />

      {/* Nội dung chữ */}
      <div className="relative z-10 flex h-full w-3/5 flex-col justify-center gap-2 p-5 sm:gap-4 sm:p-10 lg:p-14">
        <span className="w-fit rounded-full bg-[#FFCD00] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#7a0f0a] sm:text-xs">
          Bộ sưu tập mới 2026
        </span>
        <h1 className="text-2xl font-bold leading-tight text-white sm:text-4xl lg:text-6xl">
          Phong cách
          <br />
          <span className="text-[#FFCD00]">của riêng bạn.</span>
        </h1>
        <p className="hidden text-sm text-red-50 sm:block lg:text-lg">
          Thời trang Việt – tự tin thể hiện cá tính mỗi ngày.
        </p>
        <Link
          href="/products"
          className="mt-1 flex w-fit items-center gap-2 rounded-full bg-[#FFCD00] px-4 py-2 text-xs font-bold text-[#7a0f0a] transition hover:brightness-95 sm:px-6 sm:py-3 sm:text-sm"
        >
          Mua sắm ngay
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Bộ quần áo */}
      <div className="absolute right-[3%] top-1/2 z-10 w-[40%] -translate-y-1/2">
        <Image
          src="/hero-clothes.png"
          alt="Bộ sưu tập quần áo mới: áo thun, áo hoodie, áo sơ mi"
          width={1123}
          height={699}
          priority
          className="h-auto w-full"
        />
      </div>
    </section>
  );
};

export default HeroBanner;