"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const images = [
  {
    src: "/sites/found-formed/images/collage-1.jpg",
    alt: "A quiet coffee bar framed by sunlight",
    className:
      "left-0 top-[25%] w-[36vw] max-w-[296px] max-md:w-full",
    speed: 26,
  },
  {
    src: "/sites/found-formed/images/hero.jpg",
    alt: "Living room with a curved sofa and garden view",
    className:
      "left-[31.7%] top-[5%] w-[36vw] max-w-[296px] max-md:w-full",
    speed: -34,
  },
  {
    src: "/sites/found-formed/images/collage-4.jpg",
    alt: "Sculptural forms in a sunlit gallery",
    className:
      "left-[67.7%] top-[16%] w-[36vw] max-w-[296px] max-md:w-full",
    speed: 44,
  },
  {
    src: "/sites/found-formed/images/collage-5.jpg",
    alt: "Warm timber interior with a long dining table",
    className:
      "left-[79.4%] top-[52.6%] w-[36vw] max-w-[296px] max-md:w-full",
    speed: -20,
  },
  {
    src: "/sites/found-formed/images/collage-2.jpg",
    alt: "Minimal kitchen in stone and oak",
    className:
      "left-[11.7%] top-[61%] w-[36vw] max-w-[296px] max-md:w-full",
    speed: 32,
  },
  {
    src: "/sites/found-formed/images/project-sanur.jpg",
    alt: "Dark timber kitchen with a long island",
    className:
      "left-[47.7%] top-[72%] w-[36vw] max-w-[296px] max-md:w-full",
    speed: -46,
  },
];

export function Collage() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce), (max-width: 767px)",
      ).matches
    ) {
      return;
    }

    const items = Array.from(
      section.querySelectorAll<HTMLElement>("[data-collage-image]"),
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight;
      const raw = Math.min(
        1,
        Math.max(0, (viewport - rect.top) / (viewport * 1.15)),
      );
      const eased = raw * raw * (3 - 2 * raw);
      const scale = 1.29 - 0.29 * eased;

      items.forEach((item) => {
        item.style.transform = `scale(${scale.toFixed(4)})`;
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
      ref={sectionRef}
      data-nav="light"
      aria-label="Our design approach"
      className="relative z-10 bg-cream md:h-[210vh]"
    >
      <div className="shell relative overflow-hidden py-20 md:sticky md:top-0 md:flex md:h-[100svh] md:items-center md:py-0">
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {images.map((image) => (
            <div
              key={image.src + image.className}
              data-collage-image
              className={`absolute aspect-[296/198] overflow-hidden ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 z-[5] hidden h-[42%] w-[52%] bg-[linear-gradient(90deg,#fcf2e8_0%,rgba(252,242,232,0.92)_45%,rgba(252,242,232,0)_100%)] md:block" />

        <div className="relative z-10 w-full md:static">
          <div
            data-reveal
            className="max-w-[340px] pb-2 md:absolute md:bottom-[34px] md:left-0 md:pb-0"
          >
            <h2 className="text-[19px] leading-[1.25] text-olive md:text-[21px]">
              A Collection of
              <br />
              Spaces Transformed
            </h2>
            <p className="mt-2 text-[19px] leading-[1.25] text-olive md:text-[21px]">
              Through Our Refined Design Approach.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:hidden">
            {images.map((image) => (
              <div
                key={`mobile-${image.src}`}
                className="relative aspect-[296/198] overflow-hidden"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
