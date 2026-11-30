"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight } from "./icons";
import { TextReveal } from "./text-reveal";

const gallery = [
  {
    src: "/sites/found-formed/images/collage-5.jpg",
    alt: "",
    className:
      "left-[2%] top-[55%] w-[23vw] max-w-[331px] aspect-[331/221] max-md:hidden",
    speed: 420,
    start: 0.06,
  },
  {
    src: "/sites/found-formed/images/collage-4.jpg",
    alt: "",
    className:
      "right-0 top-[48%] w-[35vw] max-w-[504px] aspect-[562/337] max-md:hidden",
    speed: -520,
    start: 0.16,
  },
  {
    src: "/sites/found-formed/images/hero.jpg",
    alt: "",
    className:
      "left-[14%] bottom-[2%] w-[23vw] max-w-[331px] aspect-[331/408] max-md:left-[4%] max-md:bottom-[7%] max-md:w-[38vw]",
    speed: 360,
    start: 0.34,
  },
  {
    src: "/sites/found-formed/images/service-kitchen.jpg",
    alt: "",
    className:
      "right-[12%] bottom-[5%] w-[23vw] max-w-[331px] aspect-[331/326] max-md:right-[4%] max-md:bottom-[7%] max-md:w-[38vw]",
    speed: -440,
    start: 0.5,
  },
];

export function Cta() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section
        .querySelectorAll<HTMLElement>("[data-parallax]")
        .forEach((item) => {
          item.style.opacity = "1";
        });
      return;
    }

    const items = Array.from(
      section.querySelectorAll<HTMLElement>("[data-parallax]"),
    );
    const slides = Array.from(
      section.querySelectorAll<HTMLElement>("[data-cta-slide]"),
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - rect.top) / total),
      );

      items.forEach((item) => {
        const speed = Number(item.dataset.parallax ?? 0);
        const start = Number(item.dataset.start ?? 0.2);
        const reveal = Math.min(1, Math.max(0, (progress - start) / 0.1));
        item.style.transform = `translate3d(0, ${((progress - 0.5) * speed).toFixed(2)}px, 0)`;
        item.style.opacity = (reveal * 0.96).toFixed(3);
      });

      const pin = Math.min(1, Math.max(0, (-rect.top - 230) / 430));
      const eased = 1 - Math.pow(1 - pin, 3);

      slides.forEach((slide) => {
        const from = Number(slide.dataset.ctaSlide ?? 0);
        slide.style.transform = `translate3d(${(from * (1 - eased)).toFixed(2)}px, 0, 0)`;
      });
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

  return (
    <section
      ref={ref}
      id="contact"
      data-nav="light"
      aria-label="Transform your space"
      className="relative z-10 border-t border-black/10 bg-cream max-md:h-[2400px] md:h-[410vh]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden md:flex md:items-center">
        <div className="pointer-events-none absolute inset-0 z-0">
          {gallery.map((image) => (
            <div
              key={image.src + image.className}
              data-parallax={image.speed}
              data-start={image.start}
              className={`absolute overflow-hidden opacity-0 ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 35vw, 35vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="shell relative z-10 w-full pt-[110px] md:pt-[55px]">
          <div className="md:pl-[8.7%]">
            <TextReveal
              as="h2"
              text="Transforming"
              className="heading text-[clamp(46px,10.07vw,145px)] leading-[1] whitespace-nowrap"
              distance={200}
              duration={900}
              stagger={0}
            />
          </div>
          <div className="relative max-md:pl-[14%] md:pl-[22.5%]">
            <TextReveal
              as="h2"
              text="Visions"
              className="heading text-[clamp(46px,10.07vw,145px)] leading-[1] whitespace-nowrap"
              startDelay={120}
              distance={200}
              duration={900}
              stagger={0}
            />
            <div
              data-cta-slide="200"
              className="mt-6 max-w-[330px] md:absolute md:top-[68px] md:right-[30px] md:mt-0"
            >
              <TextReveal
                text="Ready to transform your space? Reach out to start a conversation about your vision and how we can make it a reality with Found + Formed."
                className="text-[13px] leading-[1.55] md:text-[12px]"
                startDelay={200}
                stagger={12}
              />
            </div>
          </div>
          <div data-cta-slide="-200" className="max-md:pl-[22%] md:pl-[25.7%]">
            <TextReveal
              as="h2"
              text="Into Reality"
              className="heading text-[clamp(46px,10.07vw,145px)] leading-[1] whitespace-nowrap"
              startDelay={240}
              distance={200}
              duration={900}
              stagger={120}
            />
          </div>

          <a
            href="/contact"
            data-reveal
            className="group mt-10 ml-2 inline-flex items-center gap-2.5 text-[14px] leading-none md:mt-10 md:ml-[43%]"
          >
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            <span className="border-b border-transparent pb-1 transition-colors group-hover:border-black/40">
              Get In Touch
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
