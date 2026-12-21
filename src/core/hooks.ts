"use client";
import { useEffect, useRef, useState, type RefObject } from "react";

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

/* ---------------- hooks ---------------- */
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export type Keys = [number, number][];
export function interp(p: number, k: Keys) {
  if (p <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (p <= k[i][0]) {
      const [a, av] = k[i - 1];
      const [b, bv] = k[i];
      return lerp(av, bv, easeInOut((p - a) / (b - a)));
    }
  }
  return k[k.length - 1][1];
}

export function useReducedMotion() {
  return useMedia("(prefers-reduced-motion: reduce)");
}
export function useMedia(q: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [q]);
  return m;
}

/** scroll progress (0..1) of an element. "pinned": sticky sections. "through": passes through the viewport. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, cb: (p: number) => void, mode: "pinned" | "through" = "pinned") {
  const cbr = useRef(cb);
  cbr.current = cb;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = mode === "pinned"
        ? -r.top / Math.max(1, r.height - vh)
        : (vh - r.top) / (vh + r.height);
      cbr.current(clamp(progress));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, mode]);
}

