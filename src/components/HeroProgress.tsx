"use client";
import { useEffect, useRef } from "react";
import { clamp } from "../core/hooks";

/** Thin cobalt progress line at the foot of the hero, driven by scroll (transform only, rAF-throttled). */
export function HeroProgress() {
  const line = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const sec = line.current?.closest("section");
    const f = () => {
      raf = 0;
      if (!line.current || !sec) return;
      line.current.style.transform = `scaleX(${clamp(window.scrollY / (sec.offsetHeight * 0.8))})`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-px bg-silver/10">
      <div ref={line} className="h-full origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
