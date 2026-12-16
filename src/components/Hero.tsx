import { useEffect, useRef, useState } from "react";
import { IMG } from "../assets";
import { Arrow, Link, clamp, scrollToId, useReducedMotion } from "../lib";

const HERO_BLOCKS = [
  { id: "01", title: "Digital foundations", detail: "Websites built around the way a business works.", code: "WEB / SYSTEMS", tone: "silver" },
  { id: "02", title: "Product experiences", detail: "Interactive ways to explore, configure and understand products.", code: "INTERACTION / 3D", tone: "blue" },
  { id: "03", title: "Clear information", detail: "Catalogues and journeys that make the next step obvious.", code: "CONTENT / FLOW", tone: "light" },
];

function HeroVisual() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div className="wira-braun-stage absolute inset-0 z-0 overflow-hidden" aria-label="Interactive WIRA digital experience blocks">
      <img src={IMG.materialMetal} alt="" className="wira-braun-material absolute inset-0 h-full w-full object-cover" />
      <div className="wira-braun-vignette absolute inset-0" />
      <div className="wira-braun-grid absolute inset-0" />
      <div className="wira-braun-glow absolute" />
      <div className="wira-braun-scene absolute">
        <div className={`wira-block-cluster ${reduced ? "is-static" : ""}`}>
          {HERO_BLOCKS.map((block, i) => (
            <button
              key={block.id}
              type="button"
              className={`wira-metal-block wira-metal-block--${i + 1} ${active === i ? "is-active" : ""}`}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              aria-label={`Show ${block.title}`}
            >
              <span className="wira-metal-face wira-metal-face--front">
                <span className="mono text-[.62rem] tracking-[.22em] text-silver/70">{block.id} / WIRA</span>
                <span className="wira-block-symbol" aria-hidden>{i === 0 ? "W" : i === 1 ? "↗" : "▤"}</span>
                <span className="wira-block-label">{block.code}</span>
              </span>
              <span className="wira-metal-face wira-metal-face--side" aria-hidden />
              <span className="wira-metal-face wira-metal-face--top" aria-hidden />
            </button>
          ))}
        </div>
        <div className="wira-braun-caption" aria-live="polite">
          <span className="mono text-[.62rem] tracking-[.24em] text-cobalt">{HERO_BLOCKS[active].code}</span>
          <strong>{HERO_BLOCKS[active].title}</strong>
          <span>{HERO_BLOCKS[active].detail}</span>
        </div>
        <div className="wira-braun-index mono">
          <span>EXPLORE THE SYSTEM</span>
          <span>{String(active + 1).padStart(2, "0")} <i>/</i> 03</span>
        </div>
      </div>
      <div className="wira-braun-crosshair absolute" aria-hidden><span /><span /></div>
    </div>
  );
}

export default function Hero() {
  const sec = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = () => {
      if (!line.current || !sec.current) return;
      const p = clamp(window.scrollY / (sec.current.offsetHeight * 0.8));
      line.current.style.transform = `scaleX(${p})`;
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <section ref={sec} className="wira-hero relative isolate flex min-h-[100svh] h-[100svh] flex-col overflow-hidden">
      <HeroVisual />
      <div className="wrap relative z-10 flex flex-1 flex-col justify-center pb-24 pt-[calc(var(--nav-h)+2rem)] sm:pb-28 lg:pb-32">
        <div className="wira-hero-copy max-w-[58rem]">
          <p className="wira-hero-kicker enter mb-6 text-[0.68rem] uppercase tracking-[0.28em] text-silver/80" style={{ ["--d" as string]: "120ms" }}>
            WIRA · Digital experiences
          </p>
          <h1 className="h-display enter max-w-[14ch] text-balance text-[clamp(2.55rem,7.1vw,6.7rem)]"
            style={{ ["--d" as string]: "220ms" }}>
            Digital experiences, <span className="serif font-normal tracking-[-0.02em] text-silver">designed</span> to move businesses forward.
          </h1>
          <p className="lead enter mt-8 max-w-[34rem] text-[clamp(.98rem,1.4vw,1.2rem)]" style={{ ["--d" as string]: "380ms" }}>
            We build premium websites, interactive product experiences and digital catalogues for manufacturers and ambitious B2B businesses — so products are understood and enquiries come easier.
          </p>
          <div className="enter mt-10 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "520ms" }}>
            <button type="button" className="btn btn-primary" onClick={() => scrollToId("work")}>
              Explore Our Work <Arrow />
            </button>
            <Link to="/contact" className="btn btn-ghost">
              Start a Project
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap relative z-10 hidden pb-7 lg:block">
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-wira)] border border-silver/15 bg-silver/10">
          {[
            ["Who we serve", "Manufacturers, exporters & B2B brands"],
            ["What we build", "Websites, configurators & catalogues"],
            ["Why it matters", "Clear products. Better enquiries."],
          ].map(([k, v]) => (
            <div key={k} className="bg-noir/75 px-5 py-4 backdrop-blur-xl">
              <dt className="mono text-[0.66rem] uppercase tracking-[0.22em] text-silver/70">{k}</dt>
              <dd className="mt-1 font-display text-[0.95rem] font-semibold text-ivory">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-px bg-silver/10">
        <div ref={line} className="h-full origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
