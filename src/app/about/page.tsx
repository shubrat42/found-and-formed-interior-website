import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "@/components/sites/found-formed/icons";
import { PageShell } from "@/components/sites/found-formed/page-shell";
import { Services } from "@/components/sites/found-formed/services";
import { TextReveal } from "@/components/sites/found-formed/text-reveal";

export const metadata: Metadata = {
  title: "About — Found + Formed",
  description:
    "Founded on the belief that spaces shape experiences, Found + Formed creates considered interiors and architecture from Berlin and Sweden.",
};

const team = [
  {
    name: "Anthoni Gantzmann",
    role: "Principal Architect",
    image: "/sites/found-formed/images/about-team-anthoni.jpg",
    alt: "Anthoni Gantzmann, principal architect at Found + Formed",
  },
  {
    name: "Anita Schroder",
    role: "Senior Architect",
    image: "/sites/found-formed/images/about-team-anita.jpg",
    alt: "Anita Schroder, senior architect at Found + Formed",
  },
  {
    name: "Lewis Danton",
    role: "Junior Architect",
    image: "/sites/found-formed/images/about-team-lewis.jpg",
    alt: "Lewis Danton, junior architect at Found + Formed",
  },
];

const recognition = [
  {
    publication: "AMP",
    award: "Architectural Design of The Year",
    year: "2024",
  },
  {
    publication: "AIA Awards",
    award: "Interior Design of The Year",
    year: "2023",
  },
  {
    publication: "The Arch",
    award: "The Communion: Story Behind",
    year: "2022",
  },
  {
    publication: "ArchDaily",
    award: "Top 50 Architect Firm in Europe",
    year: "2021",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <section
        data-nav="dark"
        className="relative min-h-[100svh] overflow-hidden bg-black text-white"
      >
        <Image
          src="/sites/found-formed/images/about-hero.jpg"
          alt="Warm timber living room opening onto a mountain landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.15)_45%,rgba(0,0,0,0.42)_100%)]" />

        <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-center pt-[120px] pb-20">
          <div className="relative">
            <h1 className="heading text-[clamp(48px,10vw,145px)] leading-[0.96] tracking-[0.005em]">
              <span className="block md:pl-[18%]">Every Space</span>
              <span className="block md:pl-[25%]">Should</span>
              <span className="block md:pl-[32%]">Tell A Story</span>
            </h1>

            <TextReveal
              text="Founded on the belief that spaces shape experiences, Found + Formed emerged from a desire to create interiors that resonate on a personal level."
              className="mt-9 max-w-[320px] text-[13px] leading-[1.6] text-white/95 md:absolute md:top-[4%] md:right-[3%] md:mt-0 md:text-[14px]"
              immediate
              startDelay={800}
              stagger={14}
            />

            <a
              href="#approach"
              className="group mt-10 inline-flex items-center gap-3 text-[14px] leading-none md:mt-8 md:ml-[18%] md:text-[16px]"
            >
              <ArrowRight className="h-[15px] w-[15px] transition-transform duration-300 group-hover:translate-x-1" />
              <span className="border-b border-transparent pb-1 transition-colors group-hover:border-white/60">
                Explore Our Journey
              </span>
            </a>
          </div>
        </div>
      </section>

      <div data-nav="light" className="bg-cream">
        <section
          id="approach"
          className="shell border-b border-black/10 pt-[90px] pb-[110px]"
        >
          <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
            <TextReveal
              text="Our Approach"
              className="serif-italic text-[20px] leading-none"
              stagger={20}
            />

            <div>
              <h2
                data-reveal
                className="heading text-[clamp(34px,4.45vw,64px)] leading-[1.12]"
              >
                An Approach Defined by Purpose and Precision
              </h2>
              <TextReveal
                text="We believe that design should reflect the unique character of each space and client."
                className="mt-9 max-w-[560px] text-[13px] leading-[1.7]"
                startDelay={80}
                stagger={12}
              />
              <TextReveal
                text="Guided by a mindful approach, we create environments that feel balanced, harmonious, and true to their purpose. Our process is collaborative, thorough, and deeply rooted in the belief that beauty emerges from the quiet details."
                className="mt-6 max-w-[560px] text-[13px] leading-[1.7]"
                startDelay={160}
                stagger={12}
              />
            </div>
          </div>
        </section>

        <Services />

        <section className="shell border-t border-black/10 pt-[80px] pb-[110px]">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
            <TextReveal
              text="Our Team"
              className="serif-italic text-[20px] leading-none"
              stagger={20}
            />
            <h2 className="heading max-w-[560px] text-[clamp(34px,4.45vw,64px)] leading-[1.12]">
              The People Behind
              <br />
              Found + Formed
            </h2>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-3">
            {team.map((member, index) => (
              <div
                key={member.name}
                data-reveal
                style={
                  { "--reveal-delay": `${index * 80}ms` } as CSSProperties
                }
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-olive/5">
                  <Image
                    src={member.image}
                    alt={member.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 text-[12px] leading-none text-olive">
                  {member.role}
                </p>
                <h3 className="heading mt-2 text-[20px] leading-none md:text-[28px]">
                  {member.name}
                </h3>
              </div>
            ))}
          </div>
        </section>

        <section className="shell border-t border-black/10 pt-[80px] pb-[140px]">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
            <h2
              data-reveal
              className="heading text-[clamp(34px,4.45vw,64px)] leading-none"
            >
              Recognition
            </h2>
            <TextReveal
              text="Our work has been recognized for its quality and design excellence, earning accolades from industry peers and media alike"
              className="max-w-[430px] text-[13px] leading-[1.7] md:pt-2"
              stagger={12}
            />
          </div>

          <ul className="mt-16 border-t border-black/15">
            {recognition.map((item) => (
              <li
                key={item.publication}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 gap-y-1.5 border-b border-black/15 py-5 text-[12px] leading-[1.5] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto] md:gap-y-0 md:px-3 md:text-[13px]"
              >
                <span className="order-1">{item.publication}</span>
                <span className="order-3 col-span-2 text-olive md:order-2 md:col-span-1 md:text-ink">
                  {item.award}
                </span>
                <span className="order-2 text-right text-olive md:order-3">
                  {item.year}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
