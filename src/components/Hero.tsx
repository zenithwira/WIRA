import { useEffect, useRef, useState } from "react";
import { IMG } from "../assets";
import { Arrow, Link, clamp, scrollToId, useReducedMotion } from "../lib";

const BLOCKS = [
  { number: "01", name: "Digital presence", detail: "A considered first impression. A website that makes a business feel as capable as it is.", material: "glass", image: IMG.materialGlass },
  { number: "02", name: "Product experience", detail: "Complex products, made clear. Interactive journeys that let people explore before they enquire.", material: "metal", image: IMG.materialMetal },
  { number: "03", name: "Digital catalogues", detail: "Every specification, finish and detail presented with clarity — and made easy to share.", material: "blue", image: IMG.heroObject },
] as const;

function MaterialStage() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(1);

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0;
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tx = clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
      ty = clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1);
    };
    const onLeave = () => { tx = 0; ty = 0; };
    const frame = () => {
      x += (tx - x) * .045;
      y += (ty - y) * .045;
      el.style.setProperty("--scene-x", `${x * 5}deg`);
      el.style.setProperty("--scene-y", `${y * -4}deg`);
      el.style.setProperty("--scene-light-x", `${50 + x * 22}%`);
      el.style.setProperty("--scene-light-y", `${42 + y * 18}%`);
      raf = requestAnimationFrame(frame);
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div className="wira-block-stage" ref={root}>
      <div className="wira-block-stage__light" aria-hidden />
      <div className="wira-block-stage__floor" aria-hidden />
      <div className="wira-block-stage__caption">
        <span className="mono">WIRA / MATERIAL STUDY</span>
        <span className="mono">VOL. 01 — 03</span>
      </div>
      <div className="wira-block-composition">
        {BLOCKS.map((block, index) => (
          <button type="button" key={block.number}
            className={`wira-material-block wira-material-block--${block.material} ${active === index ? "is-active" : ""}`}
            onClick={() => setActive(index)} aria-pressed={active === index}
            aria-label={`Explore ${block.name}`} style={{ "--block-index": index, "--block-image": `url(${block.image})` } as React.CSSProperties}>
            <span className="wira-material-block__surface" aria-hidden />
            <span className="wira-material-block__edge" aria-hidden />
            <span className="wira-material-block__content">
              <span className="mono">{block.number} / WIRA</span>
              <span className="wira-material-block__name">{block.name}</span>
              <span className="wira-material-block__hint">{active === index ? "SELECTED" : "EXPLORE +"}</span>
            </span>
          </button>
        ))}
        <div className="wira-block-reflection" aria-hidden />
      </div>
      <div className="wira-block-detail" aria-live="polite">
        <span className="mono text-cobalt">{BLOCKS[active].number} — SELECTED EXPERIENCE</span>
        <p>{BLOCKS[active].detail}</p>
      </div>
      <div className="wira-block-index" aria-label="Choose an experience">
        {BLOCKS.map((block, index) => (
          <button key={block.number} type="button" onClick={() => setActive(index)} aria-label={`Select ${block.name}`} aria-pressed={active === index}>
            <span>{block.number}</span>
          </button>
        ))}
      </div>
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
    <section ref={sec} className="wira-hero wira-hero--artdirected relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="wira-hero-grain" aria-hidden />
      <div className="wira-hero-orbitline" aria-hidden />
      <div className="wrap relative z-10 grid flex-1 items-center gap-8 pb-16 pt-[calc(var(--nav-h)+3.5rem)] lg:grid-cols-[.88fr_1.12fr] lg:gap-4 lg:pb-20 lg:pt-[calc(var(--nav-h)+2rem)]">
        <div className="wira-hero-copy relative z-20 max-w-[43rem]">
          <p className="wira-hero-kicker enter mb-7 text-[0.67rem] uppercase tracking-[0.28em] text-silver/75" style={{ ["--d" as string]: "120ms" }}>Independent digital studio</p>
          <h1 className="h-display enter max-w-[12ch] text-balance text-[clamp(2.8rem,6.5vw,6.25rem)] leading-[.99] tracking-[-.065em]" style={{ ["--d" as string]: "220ms" }}>
            Make your next <span className="serif font-normal italic tracking-[-.055em] text-silver">impression</span> matter.
          </h1>
          <p className="lead enter mt-9 max-w-[30rem] text-[clamp(1rem,1.25vw,1.14rem)] leading-[1.8] text-silver/80" style={{ ["--d" as string]: "380ms" }}>
            Premium websites and considered digital experiences for manufacturers, exporters and ambitious businesses.
          </p>
          <div className="enter mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ ["--d" as string]: "520ms" }}>
            <button type="button" className="btn btn-primary" onClick={() => scrollToId("work")}>Explore Our Work <Arrow /></button>
            <Link to="/contact" className="btn btn-ghost">Start a Project</Link>
          </div>
          <div className="wira-hero-footnote mt-14 flex items-center gap-4"><span className="h-px w-10 bg-cobalt" /><span className="mono text-[.62rem] tracking-[.2em] text-silver/55">DESIGNED TO MAKE AN IMPACT</span></div>
        </div>
        <div className="relative z-10 min-w-0"><MaterialStage /></div>
      </div>
      <div className="wrap relative z-10 hidden pb-7 lg:block">
        <div className="flex items-center justify-between border-t border-silver/15 pt-4">
          <span className="mono text-[.62rem] tracking-[.18em] text-silver/55">STRATEGY / DESIGN / DEVELOPMENT</span>
          <span className="mono text-[.62rem] tracking-[.18em] text-silver/55">SCROLL TO EXPLORE <span className="text-cobalt">↓</span></span>
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-px bg-silver/10"><div ref={line} className="h-full origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} /></div>
    </section>
  );
}
