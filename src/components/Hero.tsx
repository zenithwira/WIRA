import { useEffect, useRef } from "react";
import { IMG } from "../assets";
import { Arrow, Link, Mark, clamp, scrollToId, useReducedMotion } from "../lib";
import { ProductWindow } from "./Previews";

/**
 * WIRA's signature hero: the approved mark becomes a luminous, dimensional
 * centrepiece. Architectural imagery, a real interface preview and cursor-led
 * lighting create a personalised digital-studio showcase rather than a stock
 * tech illustration.
 */
function HeroVisual({ section }: { section: React.RefObject<HTMLElement | null> }) {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = stage.current;
    const sec = section.current;
    if (!el || !sec || reduced) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const move = (e: PointerEvent) => {
      if (!fine) return;
      const r = sec.getBoundingClientRect();
      tx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
      ty = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
    };
    const leave = () => { tx = 0; ty = 0; };
    const tick = () => {
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;
      el.style.setProperty("--hx", cx.toFixed(4));
      el.style.setProperty("--hy", cy.toFixed(4));
      el.style.setProperty("--light-x", `${((cx + 1) * 50).toFixed(2)}%`);
      el.style.setProperty("--light-y", `${((cy + 1) * 50).toFixed(2)}%`);
      raf = requestAnimationFrame(tick);
    };
    sec.addEventListener("pointermove", move, { passive: true });
    sec.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      sec.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, section]);

  return (
    <div ref={stage} aria-hidden className="wira-hero-visual pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.archGlass} alt="" decoding="async" fetchPriority="high" className="wira-hero-architecture absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#111318_0%,rgba(17,19,24,.94)_34%,rgba(17,19,24,.54)_70%,rgba(17,19,24,.74)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#111318_0%,transparent_38%,rgba(17,19,24,.18)_100%)]" />
      </div>

      <div className="wira-hero-light absolute inset-0" />
      <div className="wira-hero-aura absolute right-[-12%] top-[3%] h-[78%] w-[70%] rounded-full" />
      <div className="wira-hero-aura wira-hero-aura--blue absolute right-[12%] top-[22%] h-[46%] w-[38%] rounded-full" />

      <div className="wira-hero-mark absolute right-[3%] top-[13%] flex h-[68%] w-[62%] items-center justify-center"
        style={{ transform: "translate3d(calc(var(--hx,0) * -18px),calc(var(--hy,0) * -14px),0) rotateY(calc(var(--hx,0) * -7deg)) rotateX(calc(var(--hy,0) * 5deg))" }}>
        <Mark className="wira-hero-logo h-full w-auto max-w-none" />
      </div>

      <div className="wira-hero-interface absolute bottom-[11%] right-[7%] w-[min(38vw,34rem)]"
        style={{ transform: "translate3d(calc(var(--hx,0) * 24px),calc(var(--hy,0) * 18px),0) rotateY(calc(var(--hx,0) * 4deg)) rotateX(calc(var(--hy,0) * -3deg))" }}>
        <div className="wira-interface-float">
          <ProductWindow />
        </div>
      </div>

      <div className="wira-hero-orbit absolute right-[7%] top-[15%] hidden h-3 w-3 rounded-full bg-cobalt shadow-[0_0_34px_12px_rgba(49,83,206,.5)] lg:block" />
      <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-noir via-noir/35 to-transparent" />
      <div className="absolute inset-0 opacity-35 [background:radial-gradient(ellipse_at_72%_48%,transparent_0%,rgba(17,19,24,.25)_45%,#111318_100%)]" />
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
      <HeroVisual section={sec} />
      <div className="wrap relative z-10 flex flex-1 flex-col justify-center pb-24 pt-[calc(var(--nav-h)+2rem)] sm:pb-28 lg:pb-32">
        <div className="max-w-[58rem]">
          <p className="wira-hero-kicker enter mb-6 text-[0.68rem] uppercase tracking-[0.28em] text-silver/80" style={{ ["--d" as string]: "120ms" }}>
            WIRA · Digital experiences
          </p>
          <h1 className="h-display enter max-w-[14ch] text-balance text-[clamp(2.55rem,7.1vw,6.7rem)]"
            style={{ ["--d" as string]: "220ms" }}>
            Digital experiences, <span className="serif font-normal tracking-[-0.02em] text-silver">designed</span> to move businesses forward.
          </h1>
          <p className="lead enter mt-6 max-w-[34rem] text-[clamp(.98rem,1.4vw,1.2rem)]" style={{ ["--d" as string]: "380ms" }}>
            We build premium websites, interactive product experiences and digital catalogues for manufacturers and ambitious B2B businesses — so products are understood and enquiries come easier.
          </p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "520ms" }}>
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
