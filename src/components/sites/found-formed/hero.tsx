import Image from "next/image";
import { ArrowRight, Plus } from "./icons";
import { TextReveal } from "./text-reveal";

export function Hero() {
  return (
    <section
      id="top"
      data-nav="dark"
      aria-label="Found and Formed introduction"
      className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden bg-black text-white"
    >
      <Image
        src="/sites/found-formed/images/hero.jpg"
        alt="Sunlit living room with a curved sofa, timber floors and a garden beyond"
        fill
        priority
        sizes="100vw"
        className="hero-intro-image object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.48)_0%,rgba(0,0,0,0.08)_28%,rgba(0,0,0,0.02)_55%,rgba(0,0,0,0.58)_100%)]" />

      <div className="shell relative z-10 flex h-full flex-col pt-[150px] pb-[30px] max-md:pt-[148px] max-md:pb-6">
        <div className="relative flex flex-1 flex-col justify-between pb-[21px] max-md:pb-8">
          <h1 className="hero-intro-living heading ml-[6px] self-start text-[clamp(54px,11.46vw,165px)] leading-[1.1] tracking-[0.04em] max-md:ml-0 max-md:self-center">
            LIVING
          </h1>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:left-[61.7%] md:top-[44.3%]"
          >
            <Plus className="hero-intro-plus h-12 w-12 md:h-[105px] md:w-[105px]" />
          </div>

          <h1 className="hero-intro-function heading self-end pr-[21px] text-[clamp(54px,11.46vw,165px)] leading-[1.1] tracking-[0.04em] max-md:self-center max-md:pr-0">
            FUNCTION
          </h1>
        </div>

        <div className="flex items-end justify-between gap-10">
          <TextReveal
            text="Crafting interiors that blend serenity and style, Found + Formed brings thoughtful design to life with a meticulous touch and a focus on the details that matter."
            className="max-w-[336px] text-[13px] leading-[1.55] text-white/95 md:text-[16px]"
            immediate
            startDelay={2300}
            stagger={18}
            duration={700}
          />
          <a
            href="#about"
            className="hero-intro-link group hidden shrink-0 items-center gap-3 pb-1 text-[16px] leading-none sm:inline-flex"
          >
            <ArrowRight className="h-[15px] w-[15px] transition-transform duration-300 group-hover:translate-x-1" />
            <span className="border-b border-transparent pb-1 transition-colors group-hover:border-white/60">
              Explore Our Vision
            </span>
          </a>
        </div>

        <a
          href="#about"
          className="hero-intro-link mt-7 inline-flex w-fit items-center gap-3 text-[14px] leading-none sm:hidden"
        >
          <ArrowRight className="h-4 w-4" />
          <span>Explore Our Vision</span>
        </a>
      </div>
    </section>
  );
}
