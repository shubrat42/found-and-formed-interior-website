"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NewsletterForm } from "./newsletter-form";
import { Plus } from "./icons";

const links = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({
  initialOnDark = true,
}: {
  initialOnDark?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(initialOnDark);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = 46;
      let dark = true;
      document.querySelectorAll<HTMLElement>("[data-nav]").forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          dark = section.dataset.nav !== "light";
        }
      });
      setOnDark(dark);

      const footer = document.getElementById("site-footer");
      setAtFooter(Boolean(footer && footer.getBoundingClientRect().top <= probe));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header-intro fixed inset-x-0 top-0 z-50 transition-[color,opacity] duration-500 ${
          open || onDark ? "text-white" : "text-ink"
        } ${atFooter && !open ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <div className="shell flex items-center justify-between py-[23px] max-md:px-[20px] max-md:py-[18px]">
          <Link
            href="/"
            aria-label="Found + Formed — back to home"
            className="text-[21px] leading-none font-light tracking-[0.005em] max-md:text-[18px]"
            onClick={() => setOpen(false)}
          >
            <span className="hidden sm:inline">
              FOUND&ensp;+&ensp;FORMED
            </span>
            <span className="sm:hidden">F&nbsp;+&nbsp;F</span>
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
            className="flex items-center gap-3 text-[21px] leading-none font-light max-md:text-[18px]"
          >
            <span>{open ? "CLOSE" : "MENU"}</span>
            <Plus
              className={`h-[19px] w-[19px] transition-transform duration-500 ${
                open ? "rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        aria-hidden={!open}
        inert={!open}
        className={`site-menu fixed inset-0 z-40 bg-olive text-white ${
          open ? "is-open opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-[30px] pt-[162px] pb-8 max-md:pt-[118px] max-md:pb-6">
          <div className="grid gap-16 md:grid-cols-[minmax(0,1fr)_560px]">
            <nav aria-label="Main menu">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="heading block w-fit text-[64px] leading-[1.22] text-white/45 transition-colors duration-300 hover:text-white max-md:text-[46px]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-5 max-md:mt-4 max-md:gap-4">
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
              <NewsletterForm className="col-span-2 mt-14 max-md:mt-10" />
            </div>
          </div>

          <div className="mt-auto pt-16">
            <div className="flex items-end justify-between gap-6 border-t border-white/15 pt-4 text-[12px] text-white/60">
              <p>All Rights Reserved ©2024 Found + Formed</p>
              <p className="hidden sm:block">Berlin · Sweden</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
