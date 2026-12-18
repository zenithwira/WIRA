import {
  createElement,
  useEffect,
  useId,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

/* ---------------- pathname routing ---------------- */
export function normalizePath(pathname: string) {
  const raw = pathname.startsWith("#") ? pathname.slice(1) : pathname;
  const p = (raw || "/").split("?")[0].replace(/\/+$/, "");
  return p === "" ? "/" : p.startsWith("/") ? p : `/${p}`;
}
export function usePath() {
  const [p, setP] = useState(() => normalizePath(window.location.pathname));
  useEffect(() => {
    const f = () => setP(normalizePath(window.location.pathname));
    window.addEventListener("popstate", f);
    return () => window.removeEventListener("popstate", f);
  }, []);
  return p;
}
export function Link({ to, children, onClick, ...rest }: { to: string; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") return;
        e.preventDefault();
        const target = new URL(to, window.location.href);
        if (window.location.pathname !== target.pathname) {
          window.history.pushState({}, "", to);
          window.dispatchEvent(new PopStateEvent("popstate"));
        } else if (window.location.hash !== target.hash) {
          window.history.pushState({}, "", to);
        }
        if (target.hash) {
          const id = decodeURIComponent(target.hash.slice(1));
          window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), 0);
        }
      }}
    >
      {children}
    </a>
  );
}
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

/* ---------------- contact constants ---------------- */
export const CONTACT = {
  tagline: "Designed to Make an Impact.",
  email: "zenithwira@gmail.com",
  phoneDisplay: "+92 306 1522885",
  phoneDigits: "923061522885",
  mailto: "mailto:zenithwira@gmail.com",
  whatsapp: "https://wa.me/923061522885",
};

/* ---------------- logo (exact approved geometry) ---------------- */
export const LOGO = {
  viewBox: "0 0 385 200",
  bar1: "0,0 82,0 224,158 180,200",
  bar2: "135,0 217,0 296,88 252,130",
  triangle: "267,0 385,0 326,64",
};
export function Mark({ className, parts, title }: { className?: string; parts?: boolean; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox={LOGO.viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0.55" y2="1">
          <stop offset="0" stopColor="#E3E8EE" />
          <stop offset="0.5" stopColor="#B7C1CC" />
          <stop offset="1" stopColor="#8E9BAB" />
        </linearGradient>
      </defs>
      <polygon className={parts ? "wm-bar1" : undefined} points={LOGO.bar1} fill={`url(#${id}-s)`} />
      <polygon className={parts ? "wm-bar2" : undefined} points={LOGO.bar2} fill={`url(#${id}-s)`} />
      <polygon className={parts ? "wm-tri" : undefined} points={LOGO.triangle} fill="#3153CE" />
    </svg>
  );
}
export function Lockup({ size = "md", className = "" }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const s = {
    sm: { mark: "h-[22px]", gap: "gap-3.5", word: "text-[1.05rem]", sub: "text-[0.5rem]", div: "h-8" },
    md: { mark: "h-[30px]", gap: "gap-4", word: "text-[1.4rem]", sub: "text-[0.58rem]", div: "h-11" },
    lg: { mark: "h-14", gap: "gap-6", word: "text-4xl", sub: "text-[0.8rem]", div: "h-20" },
  }[size];
  return (
    <span className={`inline-flex items-center ${s.gap} ${className}`}>
      <Mark className={`${s.mark} w-auto`} />
      <span className={`block w-px ${s.div} bg-silver/45`} aria-hidden />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-semibold text-ivory ${s.word}`} style={{ letterSpacing: "0.42em", marginRight: "-0.42em" }}>
          WIRA
        </span>
        <span className={`mono mt-[0.55em] uppercase text-silver ${s.sub}`} style={{ letterSpacing: "0.36em" }}>
          Digital Studio
        </span>
      </span>
    </span>
  );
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
  const [m, setM] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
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

function useInView(threshold = 0.15): [RefObject<HTMLElement | null>, boolean] {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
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
  const [ref, seen] = useInView(mask ? 0.1 : 0.12);
  if (mask) {
    return createElement(
      as,
      { ref, className, id, style },
      <div className={`mask-reveal ${seen ? "is-in" : ""}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
        {children}
      </div>,
    );
  }
  return createElement(
    as,
    { ref, id, className: `reveal ${seen ? "is-in" : ""} ${className}`, style: { ...(style ?? {}), "--d": `${delay}ms` } },
    children,
  );
}

export function SectionHead({ title, lead, className = "", align = "left" }: { title: ReactNode; lead?: ReactNode; className?: string; align?: "left" | "center" }) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      <Reveal as="h2" className="h-section max-w-4xl text-balance">
        {title}
      </Reveal>
      {lead && (
        <Reveal delay={120} className={`lead mt-6 ${align === "center" ? "mx-auto" : ""}`}>
          {lead}
        </Reveal>
      )}
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow h-4 w-4 ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}
export function Ext() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M5 2h7v7M12 2 4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}
