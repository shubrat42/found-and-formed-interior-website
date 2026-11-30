"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "./icons";
import { projects } from "./content";

export function ProjectsIndex() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, 4);

  return (
    <>
      <div className="shell grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            data-cursor="View Project"
            className="group block"
          >
            <div
              className={`relative w-full overflow-hidden bg-olive/5 ${project.cardAspect}`}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 345px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
            </div>
            <h2 className="heading mt-5 text-[clamp(28px,2.5vw,36px)] leading-[1.1]">
              {project.title}
            </h2>
            <p className="serif-italic mt-2 text-[18px] leading-none text-olive">
              {project.categories[0]}
            </p>
          </Link>
        ))}
      </div>

      {!expanded && (
        <div className="mt-[70px] flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="border-b border-black/35 pb-1 text-[13px] leading-none transition-colors hover:border-black"
          >
            Load More
          </button>
        </div>
      )}

      <section className="shell pt-[150px] pb-[140px]">
        <div className="border-t border-black/10 pt-[60px]">
          <div className="flex items-end justify-between gap-6">
            <h2
              data-reveal
              className="heading text-[clamp(42px,4.45vw,64px)] leading-none"
            >
              Index
            </h2>
            <p className="pb-1 text-[12px] text-olive">
              {projects.length} projects
            </p>
          </div>

          <div className="mt-12 border-t border-black/15">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col gap-2 border-b border-black/15 py-5 transition-colors hover:bg-black/[0.02] md:grid md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-baseline md:gap-6 md:px-3"
              >
                <p className="serif-italic text-[16px] leading-none text-olive">
                  {project.categories.join(" / ")}
                </p>
                <h3 className="heading text-[clamp(24px,2.2vw,32px)] leading-none">
                  {project.title}
                </h3>
                <p className="flex items-center gap-3 text-[12px] leading-none text-olive md:justify-end">
                  {project.location}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
