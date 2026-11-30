import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/sites/found-formed/icons";
import { PageShell } from "@/components/sites/found-formed/page-shell";
import {
  articles,
  articlesBySlug,
  type ArticleBlock,
} from "@/components/sites/found-formed/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesBySlug.get(slug);
  if (!article) return {};

  return {
    title: `${article.title} — Found + Formed`,
    description: article.excerpt,
  };
}

function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="mx-auto max-w-[640px] px-[30px] py-[80px] md:py-[110px]">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={`${block.type}-${index}`}
              className="heading mt-14 text-[clamp(26px,2.5vw,36px)] leading-[1.2] first:mt-0"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={`${block.type}-${index}`}
              className="heading mt-9 text-[20px] leading-[1.3] md:text-[22px]"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={`${block.type}-${index}`}
              className="serif-italic mt-8 text-[22px] leading-[1.45] text-ink/90 md:text-[26px]"
            >
              {block.text}
            </blockquote>
          );
        }

        return (
          <p
            key={`${block.type}-${index}`}
            className={`text-[13px] leading-[1.8] text-ink/85 md:text-[14px] ${
              index === 0 ? "" : "mt-5"
            }`}
          >
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articlesBySlug.get(slug);
  if (!article) notFound();

  const index = articles.findIndex((item) => item.slug === article.slug);
  const nextArticles = articles.slice(index, index + 3);

  return (
    <PageShell lightHeader>
      <article>
        <section data-nav="light" className="bg-cream pt-[145px]">
          <div className="shell pb-14">
            <p className="serif-italic text-[20px] leading-none text-olive">
              News
            </p>
            <h1 className="heading mt-7 max-w-[1050px] text-[clamp(38px,4.45vw,64px)] leading-[1.1]">
              {article.title}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-[12px] leading-none text-olive">
              <span className="serif-italic text-[16px]">
                {article.category}
              </span>
              <span>|</span>
              <span>{article.date}</span>
              <span>|</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </section>

        <section
          data-nav="dark"
          className="relative aspect-[16/10] w-full overflow-hidden bg-black md:aspect-[16/9] md:max-h-[780px]"
        >
          <Image
            src={article.hero}
            alt={article.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </section>

        <div data-nav="light" className="bg-cream">
          <ArticleBody blocks={article.blocks} />

          <div className="flex justify-center pb-4">
            <Link
              href="/news"
              className="group inline-flex items-center gap-2.5 border-b border-black/25 pb-2 text-[13px] leading-none transition-colors hover:border-black"
            >
              View All Articles
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <section className="border-t border-black/10">
            <div className="shell pt-[70px] pb-[120px]">
              <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-7">
                <h2 className="heading text-[clamp(42px,4.45vw,64px)] leading-none">
                  Next Articles
                </h2>
                <Link
                  href="/news"
                  className="group inline-flex items-center gap-2.5 pb-1 text-[13px] leading-none"
                >
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  <span>View All Articles</span>
                </Link>
              </div>

              <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {nextArticles.map((next) => (
                  <Link
                    key={next.slug}
                    href={`/news/${next.slug}`}
                    data-cursor="View More"
                    className="group block"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-olive/5 ${next.cardAspect}`}
                    >
                      <Image
                        src={next.hero}
                        alt={next.heroAlt}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    </div>
                    <p className="mt-4 text-[12px] leading-[1.4] text-olive">
                      <span className="serif-italic text-[16px]">
                        {next.category}
                      </span>
                      <span className="px-2">|</span>
                      {next.date}
                    </p>
                    <h3 className="mt-2 max-w-[330px] text-[14px] leading-[1.35] md:text-[18px]">
                      {next.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
      </article>
    </PageShell>
  );
}
