import { useEffect, useRef, useState } from "react";
import { IMG } from "../assets";
import { PROJECTS, type Project } from "../data";
import { Ext, Reveal } from "../lib";
import { Browser } from "./Previews";

const byId = (id: Project["id"]) => PROJECTS.find((p) => p.id === id)!;

type FeatureProps = { full?: boolean; level?: 2 | 3 };

function Heading({ level, id, children, className = "" }: { level: 2 | 3; id: string; children: React.ReactNode; className?: string }) {
  const Tag = (level === 2 ? "h2" : "h3") as "h2";
  return (
    <Tag id={id} className={`ed-h2 ${className}`}>
      {children}
    </Tag>
  );
}

function ProjectLinks({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary">
        Visit {p.id === "korven" ? "KORVEN" : "live website"} <Ext />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {p.loom && (
        <a href={p.loom} target="_blank" rel="noreferrer" className="btn btn-ghost">
          Watch walkthrough <Ext />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

function Shot({ p, className = "", sizes }: { p: Project; className?: string; sizes?: string }) {
  return (
    <a href={p.live} target="_blank" rel="noreferrer" className={`shot rounded-[3px] shadow-[var(--shadow-panel)] ${className}`} aria-label={`Open the live ${p.name} website (opens in a new tab)`}>
      <img src={p.image} alt={p.imageAlt} width={1200} height={750} sizes={sizes} loading="lazy" decoding="async" className="aspect-[16/10] h-full w-full object-cover object-top" />
      <span className="shot-pill" aria-hidden>
        Visit live site <Ext />
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Meridian — a wide plate: the website leads, the copy sits beside it. */
export function MeridianFeature({ full = false, level = 3 }: FeatureProps) {
  const p = byId("meridian");
  return (
    <article aria-labelledby="p-meridian" className="work-sep pt-8 sm:pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <Reveal>
          <Heading level={level} id="p-meridian">{p.name}</Heading>
        </Reveal>
      </div>
      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
        <Reveal mask className="lg:col-span-8">
          <Shot p={p} sizes="(min-width:1024px) 66vw, 100vw" />
        </Reveal>
        <Reveal delay={120} className="lg:col-span-4">
          <p className="ed-body">{full ? p.blurb : p.summary}</p>
          <ProjectLinks p={p} className="mt-8" />
        </Reveal>
      </div>
      {full && (
        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h3 className="ed-h3 lg:col-span-4">What the garment customization does</h3>
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-4 border-t border-silver/15 py-5 text-[0.95rem] leading-relaxed text-silver/90">
                <span aria-hidden className="mt-[0.7em] h-px w-4 flex-none bg-cobalt" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* FORZA — offset composition: copy and specification path on the left, a taller crop on the right. */
export function ForzaFeature({ full = false, level = 3 }: FeatureProps) {
  const p = byId("forza");
  return (
    <article aria-labelledby="p-forza" className="work-sep pt-8 sm:pt-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal className="mt-5">
            <Heading level={level} id="p-forza" className="!text-[clamp(2.6rem,4.3vw,4.4rem)]">{p.name}</Heading>
          </Reveal>
          <Reveal delay={100}>
            <p className="ed-body mt-8">{full ? p.blurb : p.summary}</p>
            <ProjectLinks p={p} className="mt-8" />
          </Reveal>
          {full && (
            <ol className="mt-12 border-t border-silver/15">
              {p.highlights.map((h, i) => (
                <li key={h} className="flex items-baseline gap-5 border-b border-silver/15 py-4 text-[0.95rem] text-silver/90">
                  <span className="ed-index">0{i + 1}</span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
        <Reveal mask className="lg:col-span-7 lg:mt-32">
          <Shot p={p} sizes="(min-width:1024px) 58vw, 100vw" />
        </Reveal>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Live phone preview — loads the real KORVEN site only when asked, so it never costs a visitor bandwidth by default. */
function PhoneLive({ url }: { url: string }) {
  const [live, setLive] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const fit = () => setScale(Math.min(el.clientWidth / 390, el.clientHeight / 800));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="phone mx-auto lg:mx-0">
      <div ref={screen} className="phone__screen">
        {live ? (
          <iframe
            className="phone__frame"
            style={{ transform: `scale(${scale})` }}
            src={url}
            title="KORVEN website, live mobile preview"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <>
            <img src={IMG.korvenPhone} alt="KORVEN mobile site: a model in a black oversized hoodie." width={520} height={1100} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/30 to-transparent" />
            <button type="button" onClick={() => setLive(true)} className="btn btn-primary btn-sm absolute inset-x-4 bottom-5">
              Open live mobile site
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* KORVEN — a staged presentation: switchable desktop views plus the real mobile site. */
export function KorvenFeature({ full = false, level = 3 }: FeatureProps) {
  const p = byId("korven");
  const views = [{ src: p.image, alt: p.imageAlt, caption: "Home" }, ...(p.gallery ?? [])];
  const [i, setI] = useState(0);
  const v = views[i];
  return (
    <article aria-labelledby="p-korven" className="work-sep pt-8 sm:pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <Reveal>
          <Heading level={level} id="p-korven">{p.name}</Heading>
        </Reveal>
      </div>

      <div className="mt-10 border border-silver/15 bg-deep p-4 sm:p-6 lg:mt-14 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Browser url="korven-tau.vercel.app" className="!rounded-[3px]">
              <a href={p.live} target="_blank" rel="noreferrer" className="shot !border-0" aria-label="Open the live KORVEN website (opens in a new tab)">
                <img key={v.src} src={v.src} alt={v.alt} width={1400} height={875} loading="lazy" decoding="async" className="ed-swap aspect-[16/10] w-full object-cover object-top" />
              </a>
            </Browser>
            <div role="group" aria-label="KORVEN pages" className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
              {views.map((x, n) => (
                <button
                  key={x.caption}
                  type="button"
                  aria-pressed={n === i}
                  onClick={() => setI(n)}
                  className={`mono min-h-11 border-b py-2 text-[0.72rem] uppercase tracking-[0.16em] transition-colors ${n === i ? "border-cobalt text-ivory" : "border-transparent text-silver/65 hover:text-ivory"}`}
                >
                  {x.caption}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center justify-end gap-3 lg:col-span-4 lg:items-start">
            <PhoneLive url={p.live} />
            <p className="ed-note">Mobile site — live</p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="ed-body">{full ? p.blurb : p.summary}</p>
          <ProjectLinks p={p} className="mt-8" />
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {(full ? p.highlights : p.highlights.slice(0, 4)).map((h) => (
              <li key={h} className="flex gap-4 border-t border-silver/15 py-4 text-[0.92rem] leading-relaxed text-silver/90">
                <span aria-hidden className="mt-[0.7em] h-px w-4 flex-none bg-cobalt" />
                {h}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}
