
import Link from "next/link";

const footerGroups = [
  {
    title: "Hỗ trợ khách hàng",
    links: [
      { label: "Liên hệ", href: "/contact" },
      { label: "Chính sách đổi trả", href: "/policies/return" },
      { label: "Chính sách bảo mật", href: "/policies/privacy" },
      { label: "Điều khoản sử dụng", href: "/policies/terms" },
    ],
  },
  {
    title: "Sản phẩm",
    links: [
      { label: "Tất cả sản phẩm", href: "/products" },
      { label: "Hàng mới về", href: "/products?sort=newest" },
      { label: "Bán chạy nhất", href: "/best-sellers" },
      { label: "Khuyến mãi", href: "/promotions" },
    ],
  },
  {
    title: "Về VIETSTYLE",
    links: [
      { label: "Giới thiệu", href: "/about" },
      { label: "Liên hệ", href: "/contact" },
      { label: "Tin tức & Blog", href: "/blog" },
      { label: "Chương trình cộng tác viên", href: "/affiliate" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="mt-16 rounded-xl bg-gray-800 px-6 py-10 text-white md:px-10">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Thông tin thương hiệu */}
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="text-xl font-bold tracking-wide"
          >
            <span className="text-red-500">VIET</span>
            STYLE.
          </Link>

          <p className="text-sm leading-6 text-gray-300">
            Thời trang hiện đại, đơn giản và phù hợp
            với phong cách sống của người Việt.
          </p>

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} VIETSTYLE.
          </p>

          <p className="text-sm text-gray-400">
            Bảo lưu mọi quyền.
          </p>
        </div>

        {/* Danh sách liên kết */}
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-5 text-base font-semibold">
              {group.title}
            </h3>

            <ul className="flex flex-col gap-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 transition-colors duration-200 hover:text-red-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-gray-700 pt-5 text-center text-xs text-gray-400">
        VIETSTYLE — Thời trang Việt, phong cách của bạn.
      </div>
    </footer>
  );
};

export default Footer;
