import Image from "next/image";
import Link from "next/link";
import { projects } from "./content";

const featured = projects.slice(0, 3).map((project, index) => ({
  number: String(index + 1).padStart(2, "0"),
  name: project.title,
  description: project.subtitle,
  image: project.image,
  alt: project.imageAlt,
  href: `/projects/${project.slug}`,
}));

export function Projects() {
  return (
    <div id="projects" className="contents">
      {featured.map((project) => (
        <section
          key={project.number}
          data-nav="dark"
          aria-label={`Selected project ${project.name}`}
          className="sticky top-0 z-10 h-[100svh] min-h-[600px] overflow-hidden bg-black text-white"
        >
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.03)_35%,rgba(0,0,0,0.12)_62%,rgba(0,0,0,0.55)_100%)]" />

          <div className="shell relative z-10 flex h-full flex-col justify-between pt-[100px] pb-[46px] max-md:pt-[90px] max-md:pb-10">
            <p className="heading text-[clamp(48px,6.66vw,96px)] leading-none">
              {project.number}
            </p>

            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <h2 className="heading text-[clamp(46px,6.66vw,96px)] leading-[1.05]">
                {project.name}
              </h2>
              <p className="max-w-[367px] text-[16px] leading-[1.4] md:pb-2 md:text-[21px]">
                {project.description}
              </p>
            </div>
          </div>

          <Link
            href={project.href}
            data-cursor="View Project"
            aria-label={`View project ${project.name}`}
            className="absolute inset-0 z-20"
          />
        </section>
      ))}
    </div>
  );
}
