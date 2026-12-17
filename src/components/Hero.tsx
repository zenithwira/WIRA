import { useEffect, useRef } from "react";
import { Arrow, Link, clamp, scrollToId } from "../lib";
import ApertureStage from "./ApertureStage";
import "../styles/hero.css";

/**
 * HERO — "The Aperture".
 * Copy, calls to action, footer rule and progress line are the approved
 * WIRA hero; the right-hand material study has been replaced by a real-time
 * mechanical iris (see ./ApertureStage and ../three/aperture).
 */
export default function Hero() {
  const sec = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      if (!line.current || !sec.current) return;
      const p = clamp(window.scrollY / (sec.current.offsetHeight * 0.8));
      line.current.style.transform = `scaleX(${p})`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sec} className="ap-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="wira-hero-grain" aria-hidden />
      <div className="wrap ap-hero__grid relative z-10">
        <div className="ap-hero__copy relative z-20">
          <p className="enter ap-hero__kicker mono" style={{ ["--d" as string]: "120ms" }}>
            Independent digital studio
          </p>
          <h1 className="h-display enter ap-hero__title" style={{ ["--d" as string]: "220ms" }}>
            <span className="ap-line">Make your next</span>
            <span className="ap-line serif ap-hero__accent">impression</span>
            <span className="ap-line">matter.</span>
          </h1>
          <p className="lead enter ap-hero__lead" style={{ ["--d" as string]: "380ms" }}>
            Premium websites and considered digital experiences for manufacturers, exporters and ambitious businesses.
          </p>
          <div className="enter ap-hero__cta" style={{ ["--d" as string]: "520ms" }}>
            <button type="button" className="btn btn-primary" onClick={() => scrollToId("work")}>
              Explore Our Work <Arrow />
            </button>
            <Link to="/contact" className="btn btn-ghost">
              Start a Project
            </Link>
          </div>
          <div className="ap-hero__foot">
            <span className="h-px w-10 bg-cobalt" />
            <span className="mono">DESIGNED TO MAKE AN IMPACT</span>
          </div>
        </div>
        <div className="ap-hero__visual relative z-10 min-w-0">
          <ApertureStage />
        </div>
      </div>
      <div className="wrap relative z-10 hidden pb-7 lg:block">
        <div className="flex items-center justify-between border-t border-silver/15 pt-4">
          <span className="mono text-[.62rem] tracking-[.18em] text-silver/55">STRATEGY / DESIGN / DEVELOPMENT</span>
          <span className="mono text-[.62rem] tracking-[.18em] text-silver/55">
            SCROLL TO EXPLORE <span className="text-cobalt">↓</span>
          </span>
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-px bg-silver/10">
        <div ref={line} className="h-full origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
