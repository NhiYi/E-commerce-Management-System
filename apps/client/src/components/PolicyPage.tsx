
import Link from "next/link";

type PolicySection = {
  title: string;
  paragraphs: string[];
};

type PolicyPageProps = {
  title: string;
  description: string;
  sections: PolicySection[];
};

export default function PolicyPage({
  title,
  description,
  sections,
}: PolicyPageProps) {
  return (
    <main className="mx-auto max-w-6xl py-10">
      <div className="mb-8 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-red-600">
          Trang chủ
        </Link>
        <span>/</span>
        <span>{title}</span>
      </div>

      <section className="rounded-2xl bg-gray-100 px-6 py-14 text-center">
        <p className="mb-3 text-sm font-semibold tracking-widest text-red-600">
          VIETSTYLE POLICY
        </p>

        <h1 className="text-3xl font-bold md:text-4xl">
          {title}
        </h1>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
          {description}
        </p>
      </section>

      <div className="grid gap-8 py-12 lg:grid-cols-[260px_1fr]">
        {/* Menu chính sách */}
        <aside>
          <div className="rounded-xl border border-gray-200 p-5 lg:sticky lg:top-8">
            <h2 className="mb-5 font-bold">
              Chính sách VietStyle
            </h2>

            <nav className="flex flex-col gap-4 text-sm">
              <Link
                href="/policies/return"
                className="hover:text-red-600"
              >
                Chính sách đổi trả
              </Link>

              <Link
                href="/policies/privacy"
                className="hover:text-red-600"
              >
                Chính sách bảo mật
              </Link>

              <Link
                href="/policies/terms"
                className="hover:text-red-600"
              >
                Điều khoản sử dụng
              </Link>

              <Link
                href="/contact"
                className="hover:text-red-600"
              >
                Liên hệ hỗ trợ
              </Link>
            </nav>
          </div>
        </aside>

        {/* Nội dung chính sách */}
        <article className="rounded-xl border border-gray-200 p-6 md:p-10">
          <p className="mb-8 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
            Nội dung chính sách dự kiến dành cho dự án
            VietStyle. Các điều khoản chính thức sẽ được
            cập nhật trước khi website vận hành thực tế.
          </p>

          {sections.map((section, index) => (
            <section
              key={section.title}
              className="mb-8 border-b border-gray-100 pb-8 last:mb-0 last:border-0"
            >
              <h2 className="mb-4 text-xl font-bold">
                {index + 1}. {section.title}
              </h2>

              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="mb-3 leading-8 text-gray-600"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <div className="mt-8 rounded-lg bg-gray-100 p-6">
            <h3 className="font-semibold">
              Bạn cần hỗ trợ thêm?
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Truy cập trang liên hệ để xem thông tin hỗ trợ.
            </p>

            <Link
              href="/contact"
              className="mt-4 inline-flex rounded-lg bg-[#C91F19] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A81814]"
            >
              Liên hệ VietStyle
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
