import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

const links = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer
      id="site-footer"
      data-nav="dark"
      className="flex min-h-[100svh] flex-col overflow-x-clip bg-olive px-[30px] pt-[30px] pb-8 text-white max-md:min-h-[844px] max-md:px-[20px] max-md:pt-10"
    >
      <div className="grid gap-16 md:grid-cols-[minmax(0,1fr)_560px] md:gap-10">
        <nav aria-label="Footer menu" className="flex flex-col items-start">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="heading text-[46px] leading-[1.2] text-white/45 transition-colors duration-300 hover:text-white md:text-[64px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div>
          <div className="hidden gap-5 sm:grid sm:grid-cols-2">
            <div>
              <p className="text-[16px] leading-[1.3]">Germany</p>
              <p className="mt-5 text-[13px] leading-[1.4] text-white/80">
                Leipziger Pl. 12, 10117
                <br />
                Berlin, Germany
              </p>
              <p className="mt-3 text-[13px] leading-[1.4] text-white/80">
                1 (416) 903.8897
              </p>
            </div>
            <div>
              <p className="text-[16px] leading-[1.3]">Sweden</p>
              <p className="mt-5 text-[13px] leading-[1.4] text-white/80">
                Leipziger Pl. 12, 10117
                <br />
                Berlin, Germany
              </p>
              <p className="mt-3 text-[13px] leading-[1.4] text-white/80">
                1 (416) 903.8897
              </p>
            </div>
          </div>

          <NewsletterForm className="mt-0 sm:mt-[86px]" />
        </div>
      </div>

      <div className="mt-auto pt-24">
        <p className="heading text-[38px] leading-none tracking-[0.005em] whitespace-nowrap md:text-[152px] md:tracking-[0.045em]">
          FOUND + FORMED
        </p>
        <div className="mt-7 flex items-end justify-between gap-6 text-[12px] leading-[1.4] text-white/60">
          <p>All Rights Reserved ©2024 Found + Formed</p>
          <p className="hidden sm:block">Berlin · Sweden</p>
        </div>
      </div>
    </footer>
  );
}
