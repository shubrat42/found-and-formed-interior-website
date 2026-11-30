"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";

type TextRevealProps = {
  text: string;
  as?: "p" | "h2" | "h3";
  className?: string;
  startDelay?: number;
  stagger?: number;
  distance?: number;
  duration?: number;
  immediate?: boolean;
};

export function TextReveal({
  text,
  as = "p",
  className = "",
  startDelay = 0,
  stagger = 14,
  distance = 10,
  duration = 560,
  immediate = false,
}: TextRevealProps) {
  const ref = useRef<HTMLHeadingElement | HTMLParagraphElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let timer = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(timer);
    }

    if (immediate) {
      timer = window.setTimeout(() => setVisible(true), startDelay);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (startDelay > 0) {
          timer = window.setTimeout(() => setVisible(true), startDelay);
        } else {
          setVisible(true);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [immediate, startDelay]);

  const words = text.split(/(\s+)/);
  let wordIndex = 0;

  const content = words.map((word, index) => {
    if (!word.trim()) return " ";

    const current = wordIndex++;
    return (
      <span
        key={`${word}-${index}`}
        className="tr-word"
        style={
          {
            "--tr-delay": `${current * stagger}ms`,
            "--tr-duration": `${duration}ms`,
            "--tr-y": `${distance}px`,
          } as CSSProperties
        }
      >
        <span className="tr-inner">{word}</span>
      </span>
    );
  });

  const classes = `text-reveal ${visible ? "is-visible" : ""} ${className}`.trim();

  if (as === "h2") {
    return (
      <h2 ref={ref as RefObject<HTMLHeadingElement>} className={classes}>
        {content}
      </h2>
    );
  }

  if (as === "h3") {
    return (
      <h3 ref={ref as RefObject<HTMLHeadingElement>} className={classes}>
        {content}
      </h3>
    );
  }

  return (
    <p ref={ref as RefObject<HTMLParagraphElement>} className={classes}>
      {content}
    </p>
  );
}
