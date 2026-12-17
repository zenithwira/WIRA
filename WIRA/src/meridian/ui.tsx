import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "./cn";
import { BRAND, Catalogue } from "./siteData";

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", cb);
    return () => mql.removeEventListener("change", cb);
  };
}

export function useMediaQuery(query: string, fallback = false) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => fallback
  );
}

export const useReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

export function useInView(options?: {
  once?: boolean;
  margin?: string;
  threshold?: number;
}): [React.RefObject<any>, boolean] {
  const {
    once = true,
    margin = "0px 0px -12% 0px",
    threshold = 0.05,
  } = options || {};
  const ref = useRef<any>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin: margin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, margin, threshold]);

  return [ref, inView];
}

export function useCountUp(target: number, active: boolean, duration = 2200) {
  const reduced = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setVal(Math.round(target * ease));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration, reduced]);

  return val;
}

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    document.body.classList.add("scroll-locked");
    return () => document.body.classList.remove("scroll-locked");
  }, [locked]);
}

export interface QuotePrefill {
  category?: string;
  reference?: string;
  fabric?: string;
  requirements?: string;
  n?: number;
}

interface SiteContextValue {
  openCatalogue: (id: string, page?: number) => void;
  selectCustomizerProduct: (productId: string) => void;
  selectProductCategory: (category: string) => void;
  openProductByRef: (ref: string) => void;
  selectCapability: (title: string) => void;
  prefillQuote: (data: Omit<QuotePrefill, "n">) => void;
}

export const SiteContext = createContext<SiteContextValue>({
  openCatalogue: () => {},
  selectCustomizerProduct: () => {},
  selectProductCategory: () => {},
  openProductByRef: () => {},
  selectCapability: () => {},
  prefillQuote: () => {},
});

export const useSite = () => useContext(SiteContext);

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  variant = "up",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: any;
  variant?: "up" | "fade";
  style?: React.CSSProperties;
}) {
  const [ref, inView] = useInView();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={cn(variant === "up" ? "rv" : "rv-fade", inView && "in", className)}
      style={{ "--d": `${delay}ms`, ...style } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function WordHeading({
  text,
  as = "h2",
  className,
  accentClass = "text-cobalt",
  delay = 0,
  immediate = false,
  id,
}: {
  text: string;
  as?: any;
  className?: string;
  accentClass?: string;
  delay?: number;
  immediate?: boolean;
  id?: string;
}) {
  const [ref, inView] = useInView();
  const cleanText = text.replace(/\*/g, "");
  const lines = text.split("\n");
  let wordIndex = 0;
  const Tag = as;

  return (
    <Tag
      ref={ref}
      id={id}
      aria-label={cleanText.replace(/\n/g, " ")}
      className={cn("font-display", (inView || immediate) && "in", className)}
    >
      {lines.map((line, lIdx) => (
        <span key={lIdx} className="block" aria-hidden="true">
          {line.split(" ").map((word, wIdx) => {
            const isItalic =
              word.startsWith("*") || word.endsWith("*") || /\*/.test(word);
            const cleanWord = word.replace(/\*/g, "");
            const d = delay + wordIndex++ * 65;
            return (
              <span key={wIdx}>
                <span className="wm">
                  <span
                    style={{ "--d": `${d}ms` } as React.CSSProperties}
                    className={cn(isItalic && `italic ${accentClass}`)}
                  >
                    {cleanWord}
                  </span>
                </span>{" "}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

export function SmartImage({
  src,
  alt,
  className,
  eager,
  style,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  style?: React.CSSProperties;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("bg-noir", className)}
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,.03) 0 2px, transparent 2px 10px)",
          ...style,
        }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", className)}
      style={style}
    />
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={cn("h-4 w-4", className)}
      aria-hidden="true"
    >
      <path
        d="M4 12h16M14 6l6 6-6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      aria-label={`${BRAND.name} — Home`}
      className={cn("group flex items-center gap-3", className)}
    >
      <img
        src="/meridian-logo.svg"
        alt="Meridian Athletic Works"
        className="h-9 w-auto max-w-[min(250px,62vw)] object-contain object-left sm:h-10 sm:max-w-[300px]"
      />
    </a>
  );
}

export const METALLIC_TEXT_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(120deg,#e9dcb4 0%,#b3a077 38%,#8a7850 52%,#d9c993 78%,#a38f64 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

export function generateCatalogueCsv(c: Catalogue) {
  const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
  const rows = [
    [
      "Reference",
      "Product",
      "Catalogue",
      "Category",
      "Fabric",
      "GSM",
      "Sizes",
      "Printing Options",
      "Embroidery Options",
      "Customisation",
      "Description",
    ],
    ...c.products.map((p) => [
      p.ref,
      p.name,
      `${c.title} — ${c.subtitle} ${c.year}`,
      c.category,
      p.fabric,
      p.gsm,
      p.sizes,
      p.printing,
      p.embroidery,
      p.options.join("; "),
      p.desc,
    ]),
  ];
  return rows.map((r) => r.map(esc).join(",")).join("\n");
}

export function downloadFile(
  filename: string,
  content: string,
  mime = "text/csv;charset=utf-8"
) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
