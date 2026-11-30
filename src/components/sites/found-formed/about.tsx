import Image from "next/image";
import { ArrowRight } from "./icons";
import { TextReveal } from "./text-reveal";

export function About() {
  return (
    <section
      id="about"
      data-nav="light"
      className="shell relative z-10 bg-cream pt-[100px] pb-[100px] max-md:pt-[80px] max-md:pb-[110px]"
    >
      <div className="grid gap-y-14 md:grid-cols-[minmax(0,1fr)_560px] md:gap-x-10">
        <TextReveal
          text="About Us"
          className="serif-italic pt-2 text-[15px] leading-none"
          stagger={20}
        />
        <h2
          data-reveal
          className="heading max-w-[560px] text-[clamp(40px,4.45vw,64px)] leading-[1.2]"
        >
          Where Spaces Breathe, and Design Resonates
        </h2>
      </div>

      <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,566px)_minmax(0,557px)] md:justify-between md:gap-8">
        <div className="order-2 md:order-1">
          <div className="relative aspect-[566/481] w-full max-w-[566px] overflow-hidden">
            <Image
              src="/sites/found-formed/images/about.jpg"
              alt="Considered interior with warm timber cabinetry and a view to the pool"
              fill
              sizes="(max-width: 767px) 100vw, 566px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="order-1 max-w-[557px] md:order-2 md:pt-[260px]">
          <TextReveal
            text="At Found + Formed, we believe that every space should tell a story."
            className="text-[13px] leading-[1.6] md:text-[16px] md:leading-[1.575]"
            stagger={12}
          />
          <TextReveal
            text="With a dedication to craftsmanship and a mindful approach to design, we create environments that are as practical as they are beautiful, and as enduring as they are unique"
            className="mt-[34px] text-[13px] leading-[1.6] md:text-[16px] md:leading-[1.575]"
            startDelay={120}
            stagger={12}
          />
          <a
            href="/about"
            className="group mt-10 inline-flex items-center gap-3 text-[14px] leading-none"
          >
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            <span className="border-b border-transparent pb-1 transition-colors group-hover:border-black/40">
              Meet Our Team
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
