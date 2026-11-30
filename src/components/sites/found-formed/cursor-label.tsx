"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "./icons";

export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    let lastLabel = "";
    let shown = false;
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      if (!ref.current) return;
      ref.current.style.transform = `translate3d(${x + 18}px, ${y + 9}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;

      const target = (event.target as Element | null)?.closest?.("[data-cursor]");
      const next = target?.getAttribute("data-cursor") ?? "";

      if (next !== lastLabel) {
        lastLabel = next;
        setLabel(next);
      }

      const shouldShow = next.length > 0;
      if (shouldShow !== shown) {
        shown = shouldShow;
        setVisible(shouldShow);
      }

      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[70] flex items-center gap-2.5 text-[16px] font-light whitespace-nowrap text-white mix-blend-difference transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <span>{label}</span>
      <Plus className="h-[18px] w-[18px]" />
    </div>
  );
}
