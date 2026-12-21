"use client";
import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/* One shared IntersectionObserver for every reveal on the page. */
let io: IntersectionObserver | null = null;
const getIO = () =>
  (io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io?.unobserve(e.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
  ));

function useReveal() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const o = getIO();
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  return ref;
}

export function Reveal({
  as = "div",
  delay = 0,
  mask = false,
  className = "",
  children,
  id,
  style,
}: {
  as?: string;
  delay?: number;
  mask?: boolean;
  className?: string;
  children?: ReactNode;
  id?: string;
  style?: CSSProperties;
}) {
  const ref = useReveal();
  if (mask) {
    return createElement(
      as,
      { ref, className: `mask-reveal ${className}`, id, style: { ...(style ?? {}), "--d": `${delay}ms` } },
      children,
    );
  }
  return createElement(as, { ref, id, className: `reveal ${className}`, style: { ...(style ?? {}), "--d": `${delay}ms` } }, children);
}
