import type { Metadata } from "next";
import { PageShell } from "@/components/sites/found-formed/page-shell";
import { ProjectsIndex } from "@/components/sites/found-formed/projects-index";
import { TextReveal } from "@/components/sites/found-formed/text-reveal";

export const metadata: Metadata = {
  title: "Projects — Found + Formed",
  description:
    "A selection of residential, hospitality and commercial work by Found + Formed.",
};

export default function ProjectsPage() {
  return (
    <PageShell lightHeader>
      <section data-nav="light" className="bg-cream pt-[150px]">
        <div className="shell pb-[70px]">
          <div className="flex flex-col justify-between gap-8 border-b border-black/10 pb-[65px] sm:flex-row sm:items-start">
            <h1
              data-reveal
              className="heading max-w-[860px] text-[clamp(42px,4.45vw,64px)] leading-[1.12]"
            >
              Focus on Creating Cohesive, Livable Spaces
            </h1>
            <TextReveal
              text="Projects"
              className="serif-italic shrink-0 text-[20px] leading-none sm:pt-2"
              stagger={20}
            />
          </div>
        </div>

        <ProjectsIndex />
      </section>
    </PageShell>
  );
}
