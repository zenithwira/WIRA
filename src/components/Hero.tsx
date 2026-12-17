import { useState, type CSSProperties } from "react";
import { Arrow, Link, scrollToId } from "../lib";

type Feature = { id: string; index: string; title: string; detail: string; className: string };
const FEATURES: Feature[] = [
  { id: "web", index: "01", title: "Digital foundations", detail: "Distinctive websites that make a business, its products and its capabilities immediately clear.", className: "hero-block--web" },
  { id: "product", index: "02", title: "Product experiences", detail: "Interactive product journeys that help buyers explore options and understand the detail.", className: "hero-block--product" },
  { id: "catalogue", index: "03", title: "Connected catalogues", detail: "Digital catalogues and enquiry paths that turn product information into useful conversations.", className: "hero-block--catalogue" },
];

function HeroScene() {
  const [active, setActive] = useState("web");
  const selected = FEATURES.find((item) => item.id === active) ?? FEATURES[0];
  return (
    <div className="wira-braun-scene" aria-label="Explore WIRA's three digital capabilities">
      <div className="hero-scene-glow" />
      <div className="hero-scene-grid" />
      <div className="hero-scene-floor" />
      <div className="hero-blocks" aria-label="Interactive capability blocks">
        {FEATURES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={active === item.id}
            aria-label={`Explore ${item.title}`}
            onClick={() => setActive(item.id)}
            className={`hero-block ${item.className} ${active === item.id ? "is-active" : ""}`}
            style={{ "--block-index": i } as CSSProperties}
          >
            <span className="hero-block-face hero-block-face--front"><span className="hero-block-index">{item.index}</span><span className="hero-block-symbol" aria-hidden>{i === 0 ? "W" : i === 1 ? "↗" : "▤"}</span></span>
            <span className="hero-block-face hero-block-face--side" />
            <span className="hero-block-face hero-block-face--top" />
          </button>
        ))}
      </div>
      <div className="hero-scene-caption" aria-live="polite">
        <span className="mono">{selected.index} / 03</span>
        <span className="hero-caption-rule" />
        <span className="hero-caption-copy"><strong>{selected.title}</strong><small>{selected.detail}</small></span>
      </div>
      <div className="hero-scene-coordinate mono">WIRA / DIGITAL STUDIO</div>
      <span className="hero-scene-orbit hero-scene-orbit--one" />
      <span className="hero-scene-orbit hero-scene-orbit--two" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="wira-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="wira-hero-backdrop absolute inset-0" />
      <div className="wrap relative z-10 flex flex-1 flex-col justify-center pb-20 pt-[calc(var(--nav-h)+2.5rem)] lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-16">
        <div className="relative z-20 lg:col-span-6 xl:col-span-5">
          <p className="wira-hero-kicker enter mb-7 text-[0.68rem] uppercase tracking-[0.28em] text-silver/75" style={{ ["--d" as string]: "120ms" }}>
            WIRA · Digital experiences
          </p>
          <h1 className="h-display enter max-w-[13ch] text-balance text-[clamp(2.8rem,6.3vw,6.2rem)]" style={{ ["--d" as string]: "220ms" }}>
            Digital experiences, <span className="serif font-normal tracking-[-0.02em] text-silver">designed</span> to move businesses forward.
          </h1>
          <p className="lead enter mt-8 max-w-[34rem] text-[clamp(.98rem,1.35vw,1.15rem)] leading-[1.75]" style={{ ["--d" as string]: "380ms" }}>
            We build premium websites, interactive product experiences and digital catalogues for manufacturers and ambitious B2B businesses — so products are understood and enquiries come easier.
          </p>
          <div className="enter mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ ["--d" as string]: "520ms" }}>
            <button type="button" className="btn btn-primary" onClick={() => scrollToId("work")}>Explore Our Work <Arrow /></button>
            <Link to="/contact" className="btn btn-ghost">Start a Project</Link>
          </div>
        </div>
        <div className="relative mt-10 min-h-[23rem] sm:min-h-[28rem] lg:col-span-7 lg:col-start-6 lg:mt-0 lg:min-h-[min(76svh,48rem)] xl:col-span-8 xl:col-start-5">
          <HeroScene />
        </div>
      </div>
      <div className="wrap relative z-10 hidden pb-7 lg:block">
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-wira)] border border-silver/15 bg-silver/10">
          {[["Who we serve", "Manufacturers, exporters & B2B brands"], ["What we build", "Websites, configurators & catalogues"], ["Why it matters", "Clear products. Better enquiries."]].map(([k, v]) => (
            <div key={k} className="bg-noir/75 px-5 py-4 backdrop-blur-xl"><dt className="mono text-[0.66rem] uppercase tracking-[0.22em] text-silver/70">{k}</dt><dd className="mt-1 font-display text-[0.95rem] font-semibold text-ivory">{v}</dd></div>
          ))}
        </dl>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-px bg-silver/10"><div className="h-full w-1/4 origin-left bg-cobalt" /></div>
    </section>
  );
}
