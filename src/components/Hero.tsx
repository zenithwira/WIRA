import { Arrow, CONTACT, Link } from "../lib";
import ApertureStage from "./ApertureStage";
import { HeroProgress } from "./HeroProgress";
import "../styles/hero.css";

/**
 * HERO — "The Aperture". Copy and calls to action are server-rendered; the WebGL
 * iris (ApertureStage) loads Three.js lazily on the client.
 */
export default function Hero() {
  return (
    <section className="ap-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="wira-hero-grain" aria-hidden />
      <div className="wrap ap-hero__grid relative z-10">
        <div className="ap-hero__copy relative z-20">
          <h1 className="h-display enter ap-hero__title" style={{ ["--d" as string]: "220ms" }}>
            <span className="ap-line">Make your next</span>
            <span className="ap-line serif ap-hero__accent">impression</span>
            <span className="ap-line">matter.</span>
          </h1>
          <p className="lead enter ap-hero__lead" style={{ ["--d" as string]: "380ms" }}>
            Premium websites and considered digital experiences for manufacturers, exporters and ambitious businesses.
          </p>
          <div className="enter ap-hero__cta" style={{ ["--d" as string]: "520ms" }}>
            <Link to="/work" className="btn btn-primary">
              Explore Our Work <Arrow />
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Start a Project
            </Link>
          </div>
        </div>
        <div className="ap-hero__visual relative z-10 min-w-0">
          <ApertureStage />
        </div>
      </div>
      <div className="wrap relative z-10 hidden pb-7 lg:block">
        <div className="flex items-center justify-between border-t border-silver/15 pt-4">
          <span className="serif text-[.95rem] text-silver/80">{CONTACT.tagline}</span>
          <span className="mono text-[.62rem] tracking-[.18em] text-silver/55">
            SCROLL TO EXPLORE <span className="text-cobalt">↓</span>
          </span>
        </div>
      </div>
      <HeroProgress />
    </section>
  );
}
