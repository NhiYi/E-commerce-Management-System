
import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Home } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";
import {
  SignedIn,
  SignedOut,
  SignInButton,
} from "@clerk/nextjs";
import ProfileButton from "./ProfileButton";
import { Suspense } from "react";

const Navbar = () => {
  return (
    <nav className="relative z-40 flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-4 border-b border-gray-200 pb-4">

      {/* LOGO */}
      <Link
        href="/"
        className="order-1 flex shrink-0 items-center"
        aria-label="VietStyle - Trang chủ"
      >
        <Image
          src="/logo-horizontal.svg"
          alt="VIETSTYLE - Thời trang Việt"
          width={150}
          height={42}
          className="h-8 w-auto md:h-10"
          priority
        />
      </Link>

      {/* THANH TÌM KIẾM */}
      <div className="order-3 w-full md:order-2 md:w-auto">
        <Suspense
          fallback={
            <div className="h-11 w-full animate-pulse rounded-lg bg-gray-100 md:w-[320px] lg:w-[380px]" />
          }
        >
          <SearchBar />
        </Suspense>
      </div>

      {/* CÁC CHỨC NĂNG */}
      <div className="order-2 ml-auto flex shrink-0 items-center gap-3 sm:gap-5 md:order-3">

        {/* TRANG CHỦ */}
        <Link
          href="/"
          title="Trang chủ"
          aria-label="Trang chủ"
          className="hidden text-gray-600 transition hover:text-[#C91F19] sm:block"
        >
          <Home className="h-5 w-5" />
        </Link>

        {/* GIỎ HÀNG */}
        <ShoppingCartIcon />

        {/* CHƯA ĐĂNG NHẬP */}
        <SignedOut>
          <SignInButton>
            <button className="cursor-pointer whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium text-gray-700 transition hover:text-[#C91F19]">
              Đăng nhập
            </button>
          </SignInButton>
        </SignedOut>

        {/* ĐÃ ĐĂNG NHẬP */}
        <SignedIn>
          <ProfileButton />
        </SignedIn>
      </div>
    </nav>
  );
};

export default Navbar;
