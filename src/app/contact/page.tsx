import type { Metadata } from "next";
import { ContactForm } from "@/components/sites/found-formed/contact-form";
import { ArrowRight } from "@/components/sites/found-formed/icons";
import { PageShell } from "@/components/sites/found-formed/page-shell";
import { TextReveal } from "@/components/sites/found-formed/text-reveal";

export const metadata: Metadata = {
  title: "Contact — Found + Formed",
  description:
    "Ready to transform your spaces? Get in touch with Found + Formed in Berlin and Sweden.",
};

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com/visuvium" },
  { label: "X", href: "https://x.com/visuvium" },
];

export default function ContactPage() {
  return (
    <PageShell lightHeader>
      <section
        data-nav="light"
        className="min-h-[100svh] bg-cream pt-[150px] pb-[110px]"
      >
        <div className="shell">
          <TextReveal
            text="Contact"
            className="serif-italic text-[20px] leading-none"
            stagger={20}
          />
          <h1 className="heading mt-7 max-w-[760px] text-[clamp(38px,4.45vw,64px)] leading-[1.1]">
            Ready To Transform
            <br />
            Your Spaces?
          </h1>

          <div className="mt-20 grid gap-16 md:mt-[110px] md:grid-cols-[minmax(0,600px)_300px] md:justify-between">
            <ContactForm />

            <aside>
              <div>
                <p className="border-b border-black/20 pb-3 text-[16px] leading-none">
                  Get In Touch
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href="mailto:studio@foundformed.com"
                    className="group inline-flex items-center gap-3 text-[14px] leading-none"
                  >
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    studio@foundformed.com
                  </a>
                  <a
                    href="tel:+4987862018694"
                    className="group inline-flex items-center gap-3 text-[14px] leading-none"
                  >
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    +49 8786 2018 694
                  </a>
                </div>
              </div>

              <div className="mt-14">
                <p className="border-b border-black/20 pb-3 text-[16px] leading-none">
                  Socials
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-3 text-[14px] leading-none"
                    >
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
