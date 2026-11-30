import { About } from "@/components/sites/found-formed/about";
import { Collage } from "@/components/sites/found-formed/collage";
import { Cta } from "@/components/sites/found-formed/cta";
import { CursorLabel } from "@/components/sites/found-formed/cursor-label";
import { Hero } from "@/components/sites/found-formed/hero";
import { News } from "@/components/sites/found-formed/news";
import { Projects } from "@/components/sites/found-formed/projects";
import { RevealObserver } from "@/components/sites/found-formed/reveal-observer";
import { Services } from "@/components/sites/found-formed/services";
import { SiteFooter } from "@/components/sites/found-formed/site-footer";
import { SiteHeader } from "@/components/sites/found-formed/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Collage />
        <Projects />
        <Services />
        <News />
        <Cta />
      </main>
      <SiteFooter />
      <CursorLabel />
      <RevealObserver />
    </>
  );
}
