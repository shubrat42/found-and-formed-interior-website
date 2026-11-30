import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "./icons";

const stories = [
  {
    href: "/news/meet-anthoni-the-visionary-behind-found-formed",
    image: "/sites/found-formed/images/news-anthoni.jpg",
    alt: "Portrait of Anthoni, founder of Found + Formed",
    meta: "Studio | Apr 2, 2024",
    title: "Meet Anthoni: The Visionary Behind Found + Formed",
    aspect: "aspect-[330/438]",
  },
  {
    href: "/news/top-3-architecture-bureau-in-germany",
    image: "/sites/found-formed/images/news-award.jpg",
    alt: "Glass sphere held in warm light",
    meta: "Award | Jan 5, 2024",
    title: "Found + Formed Nominated as Top 3 Architecture Bureau in Germany",
    aspect: "aspect-[330/495]",
  },
  {
    href: "/news/latest-commercial-design-by-found-formed",
    image: "/sites/found-formed/images/news-commercial.jpg",
    alt: "Contemporary commercial building at dusk",
    meta: "News | Dec 23, 2023",
    title: "Latest Commercial Design by Found + Formed",
    aspect: "aspect-[330/330]",
  },
  {
    href: "/news/how-we-developed-our-work-culture",
    image: "/sites/found-formed/images/news-culture.jpg",
    alt: "The Found + Formed team gathered around a table",
    meta: "Studio | Nov 10, 2023",
    title: "How We Developed Our Work Culture",
    aspect: "aspect-[330/226]",
  },
];

export function News() {
  return (
    <section
      id="news"
      data-nav="light"
      className="shell relative z-10 bg-cream pt-[100px] pb-[100px] max-md:pt-16 max-md:pb-16"
    >
      <div className="flex items-end justify-between gap-6">
        <h2
          data-reveal
          className="serif-italic text-[clamp(48px,4.45vw,64px)] leading-[1.05]"
        >
          News
        </h2>
        <Link
          href="/news"
          className="group mb-2 inline-flex items-center gap-2.5 text-[14px] leading-none"
        >
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          <span>View All</span>
        </Link>
      </div>

      <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-[100px] lg:grid-cols-4">
        {stories.map((story, index) => (
          <article
            key={story.title}
            data-reveal
            style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            className="group"
          >
            <Link
              href={story.href}
              data-cursor="View More"
              className="block"
            >
            <div className={`relative w-full overflow-hidden ${story.aspect}`}>
              <Image
                src={story.image}
                alt={story.alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 330px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
            </div>
            <p className="mt-4 text-[12px] leading-[1.3] text-olive/75">
              {story.meta}
            </p>
            <h3 className="mt-2 max-w-[330px] text-[14px] leading-[1.35] md:text-[18px]">
              {story.title}
            </h3>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
