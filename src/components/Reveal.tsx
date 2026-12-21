
"use client";

import {
  createElement,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

function useReveal() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("is-in");
          observer.disconnect();
        }
      },
      {
        threshold: 0,
        rootMargin: "100px 0px",
      },
    );

    observer.observe(el);

    // Safety fallback: prevent content from staying hidden.
    const fallback = window.setTimeout(() => {
      el.classList.add("is-in");
      observer.disconnect();
    }, 2500);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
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

  return createElement(
    as,
    {
      ref,
      id,
      className: `${mask ? "mask-reveal" : "reveal"} ${className}`,
      style: {
        ...(style ?? {}),
        "--d": `${delay}ms`,
      },
    },
    children,
  );
}
