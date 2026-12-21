import { useId } from "react";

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
