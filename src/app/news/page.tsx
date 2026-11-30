import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/sites/found-formed/page-shell";
import { articles } from "@/components/sites/found-formed/content";
import { TextReveal } from "@/components/sites/found-formed/text-reveal";

export const metadata: Metadata = {
  title: "News — Found + Formed",
  description:
    "Studio news, awards and reflections from Found + Formed on design, architecture and the work behind the projects.",
};

export default function NewsPage() {
  return (
    <PageShell lightHeader>
      <section data-nav="light" className="bg-cream pt-[150px]">
        <div className="shell">
          <div className="flex flex-col justify-between gap-8 border-b border-black/10 pb-[65px] md:flex-row md:items-start">
            <h1
              data-reveal
              className="serif-italic text-[clamp(48px,4.45vw,64px)] leading-none"
            >
              News
            </h1>
            <TextReveal
              text="Dive into our latest thoughts on design, industry trends, and behind-the-scenes looks at our projects. Follow along as we share our journey and the inspirations behind our work."
              className="max-w-[430px] text-[13px] leading-[1.65] md:pt-2"
              stagger={12}
            />
          </div>

          <div className="grid gap-x-5 gap-y-16 pt-[60px] pb-[150px] md:grid-cols-3">
            {articles.map((article, index) => (
              <Link
                key={article.slug}
                href={`/news/${article.slug}`}
                data-cursor="View More"
                data-reveal
                className={`group block ${index === 1 ? "md:mt-16" : ""}`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-olive/5 ${article.cardAspect}`}
                >
                  <Image
                    src={article.hero}
                    alt={article.heroAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                </div>
                <p className="mt-4 text-[12px] leading-[1.4] text-olive">
                  <span className="serif-italic text-[16px]">
                    {article.category}
                  </span>
                  <span className="px-2">|</span>
                  {article.date}
                </p>
                <h2 className="mt-2 max-w-[330px] text-[14px] leading-[1.35] md:text-[18px]">
                  {article.title}
                </h2>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
