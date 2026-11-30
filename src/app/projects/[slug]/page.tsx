import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/sites/found-formed/icons";
import { PageShell } from "@/components/sites/found-formed/page-shell";
import {
  projects,
  projectsBySlug,
} from "@/components/sites/found-formed/content";
import { TextReveal } from "@/components/sites/found-formed/text-reveal";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsBySlug.get(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Found + Formed`,
    description: project.subtitle,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projectsBySlug.get(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProjects = projects.slice(index + 1, index + 4);
  const darkHero = ["villa-cavaleri", "lake-estate", "villa-248"].includes(
    project.slug,
  );

  return (
    <PageShell lightHeader={!darkHero}>
      <article>
        <section
          data-nav={darkHero ? "dark" : "light"}
          className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {!darkHero && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[240px] bg-[linear-gradient(180deg,rgba(252,242,232,0.72)_0%,rgba(252,242,232,0.12)_65%,rgba(252,242,232,0)_100%)]" />
          )}
          <div className="shell relative z-10 flex h-full items-start pt-[130px] md:pt-[150px]">
            <h1
              className={`heading text-[clamp(52px,6.66vw,96px)] leading-none ${
                darkHero ? "text-white" : "text-ink"
              }`}
            >
              {project.title}
            </h1>
          </div>
        </section>

        <div data-nav="light" className="bg-cream">
          <section className="shell border-b border-black/10 py-[64px] md:py-[80px]">
            <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
              <h2 className="heading max-w-[560px] text-[clamp(26px,2.5vw,36px)] leading-[1.25]">
                {project.subtitle}
              </h2>

              <div>
                <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-black/15 pb-4 text-[13px] leading-[1.4] text-olive">
                  <TextReveal
                    text={project.categories.join(" / ")}
                    stagger={14}
                  />
                  <p className="md:ml-auto">
                    {project.location} — {project.year}
                  </p>
                </div>
                <p className="mt-7 max-w-[420px] text-[13px] leading-[1.7] text-ink/80">
                  {project.description}
                </p>
              </div>
            </div>
          </section>

          <section>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={project.gallery[0].src}
                alt={project.gallery[0].alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            <div className="shell py-[80px] md:py-[110px]">
              <p
                data-reveal
                className="heading max-w-[460px] text-[clamp(24px,2.5vw,36px)] leading-[1.3]"
              >
                {project.quoteA}
              </p>
            </div>

            <div className="shell grid gap-5 md:grid-cols-2">
              {project.gallery.slice(1, 3).map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[4/3] w-full overflow-hidden"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="shell flex justify-end py-[80px] md:py-[110px]">
              <p
                data-reveal
                className="heading max-w-[460px] text-[clamp(24px,2.5vw,36px)] leading-[1.3]"
              >
                {project.quoteB}
              </p>
            </div>

            {project.gallery[3] && (
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={project.gallery[3].src}
                  alt={project.gallery[3].alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            )}
          </section>

          <section className="border-t border-black/10">
            <div className="shell pt-[70px] pb-[120px]">
              <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-7">
                <h2 className="heading text-[clamp(42px,4.45vw,64px)] leading-none">
                  Next Projects
                </h2>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2.5 pb-1 text-[13px] leading-none"
                >
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  <span>Back to All Projects</span>
                </Link>
              </div>

              {nextProjects.length > 0 ? (
                <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {nextProjects.map((next) => (
                    <Link
                      key={next.slug}
                      href={`/projects/${next.slug}`}
                      data-cursor="View Project"
                      className="group block"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-olive/5">
                        <Image
                          src={next.image}
                          alt={next.imageAlt}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                        />
                      </div>
                      <h3 className="heading mt-4 text-[28px] leading-none md:text-[36px]">
                        {next.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-none text-olive">
                        {next.location}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="mt-14">
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-3 text-[16px]"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    Explore All Projects
                  </Link>
                </div>
              )}
            </div>
          </section>
        </div>
      </article>
    </PageShell>
  );
}
