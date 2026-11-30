"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TextReveal } from "./text-reveal";

const services = [
  {
    number: "01",
    name: "Interior Design",
    feature: "/sites/found-formed/images/about.jpg",
    thumb: "/sites/found-formed/images/hero.jpg",
    alt: "Interior design project with a pool terrace",
  },
  {
    number: "02",
    name: "Architecture",
    feature: "/sites/found-formed/images/collage-2.jpg",
    thumb: "/sites/found-formed/images/service-kitchen.jpg",
    alt: "Architectural kitchen with stone and oak",
  },
  {
    number: "03",
    name: "Project Management",
    feature: "/sites/found-formed/images/collage-5.jpg",
    thumb: "/sites/found-formed/images/collage-4.jpg",
    alt: "Completed project with a long timber dining table",
  },
  {
    number: "04",
    name: "Furniture Design",
    feature: "/sites/found-formed/images/service-architecture.jpg",
    thumb: "/sites/found-formed/images/service-furniture.jpg",
    alt: "Sculptural chair in a concrete gallery",
  },
];

export function Services() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) setActive(0);
      },
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % services.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, [paused, inView]);

  return (
    <section
      ref={sectionRef}
      data-nav="light"
      aria-label="What we do"
      className="shell relative z-10 bg-cream pt-[70px] pb-[150px] max-md:pt-16 max-md:pb-20"
    >
      <div className="grid gap-y-10 md:grid-cols-[minmax(0,1fr)_560px] md:gap-x-10">
        <h2
          data-reveal
          className="heading text-[clamp(52px,6.66vw,96px)] leading-[1.2]"
        >
          What We Do
        </h2>
        <div className="max-w-[560px] text-[13px] leading-[1.6] md:justify-self-end md:pt-[156px] md:text-[16px]">
          <TextReveal
            text="From initial concept to final touches, Found + Formed offers a range of services designed to meet the unique needs of each client."
            stagger={12}
          />
          <TextReveal
            text="We specialize in residential interiors, commercial spaces, and custom furniture design, always with a focus on creating cohesive, livable spaces."
            className="mt-6"
            startDelay={100}
            stagger={12}
          />
        </div>
      </div>

      <div
        className="mt-[70px] grid gap-10 md:mt-[210px] md:grid-cols-[minmax(0,704px)_minmax(0,676px)] md:items-start md:justify-between md:gap-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="order-2 md:order-1 md:pl-[26px]">
          <ul className="flex flex-col gap-[22px]">
            {services.map((service, index) => (
              <li key={service.number}>
                <button
                  type="button"
                  aria-pressed={active === index}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`group flex items-baseline gap-3 text-left text-[18px] leading-[1.2] transition-colors duration-300 md:text-[28px] ${
                    active === index ? "text-ink" : "text-[#b8b0a6]"
                  }`}
                >
                  <span className="w-6 text-[10px] leading-none md:text-[12px]">
                    {service.number}
                  </span>
                  <span>{service.name}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="relative mt-12 hidden aspect-[442/355] w-full max-w-[442px] overflow-hidden md:-ml-[26px] md:mt-[88px] md:block">
            {services.map((service, index) => (
              <Image
                key={service.thumb}
                src={service.thumb}
                alt=""
                fill
                sizes="442px"
                className={`object-cover transition-opacity duration-700 ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative order-1 aspect-[676/672] w-full overflow-hidden md:order-2 md:max-w-[676px]">
          {services.map((service, index) => (
            <Image
              key={service.feature}
              src={service.feature}
              alt={service.alt}
              fill
              sizes="(max-width: 767px) 100vw, 676px"
              className={`object-cover transition-opacity duration-700 ${
                active === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
