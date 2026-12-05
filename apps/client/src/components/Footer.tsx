import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="mt-16 flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-800 p-8 rounded-lg">
      <div className="flex flex-col gap-4 items-center md:items-start">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="VIETSTYLE" width={36} height={36} />
          <p className="hidden md:block text-md font-medium tracking-wider text-white">
            VIETSTYLE.
          </p>
        </Link>
        <p className="text-sm text-gray-400">© 2026 VIETSTYLE.</p>
        <p className="text-sm text-gray-400">Bảo lưu mọi quyền.</p>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Hỗ trợ khách hàng</p>
        <Link href="/">Liên hệ</Link>
        <Link href="/">Chính sách đổi trả</Link>
        <Link href="/">Chính sách bảo mật</Link>
        <Link href="/">Điều khoản sử dụng</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Sản phẩm</p>
        <Link href="/products">Tất cả sản phẩm</Link>
        <Link href="/">Hàng mới về</Link>
        <Link href="/">Bán chạy nhất</Link>
        <Link href="/">Khuyến mãi</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Về VIETSTYLE</p>
        <Link href="/">Giới thiệu</Link>
        <Link href="/">Liên hệ</Link>
        <Link href="/">Tin tức &amp; Blog</Link>
        <Link href="/">Chương trình cộng tác viên</Link>
      </div>
    </div>
  );
};

export default Footer;