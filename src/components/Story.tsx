import { useRef, useState, type CSSProperties } from "react";
import { useMedia, useReducedMotion, useScrollProgress } from "../lib";

export const CHAPTERS = [
  { n: "01", label: "Clarity", time: "08:12 · MORNING", title: "Start with a clearer picture.", text: "The first impression should make the important things feel effortless to understand. We bring the essential details into focus." },
  { n: "02", label: "Presence", time: "12:40 · DAYLIGHT", title: "Give your business presence.", text: "A considered digital identity gives every product, capability and message a place to belong — across every screen." },
  { n: "03", label: "Experience", time: "17:26 · GOLDEN HOUR", title: "Make every interaction count.", text: "Thoughtful interactions help people explore, compare and understand what makes your business worth choosing." },
  { n: "04", label: "Momentum", time: "21:08 · AFTER DARK", title: "Leave a lasting impression.", text: "When the story is clear and the next step is obvious, your digital presence can keep working long after the day ends." },
];
const chapterAt = (p: number) => (p < 0.24 ? 0 : p < 0.5 ? 1 : p < 0.76 ? 2 : 3);

function LightScene({ progress }: { progress: number }) {
  return (
    <div className="elysia-scene" style={{ "--day-progress": progress, "--sun-x": `${18 + progress * 64}%`, "--sun-y": `${37 - Math.sin(progress * Math.PI) * 17}%`, "--sky-hue": `${224 - progress * 24}`, "--sky-lightness": `${13 + progress * 8}%`, "--sun-opacity": `${0.75 - progress * 0.25}`, "--haze-opacity": `${0.08 + progress * 0.2}`, "--glow-opacity": `${0.16 + progress * 0.15}`, "--haze-x": `${progress * 16}vw` } as CSSProperties} aria-hidden="true">
      <div className="elysia-sky" />
      <div className="elysia-haze elysia-haze--one" />
      <div className="elysia-haze elysia-haze--two" />
      <div className="elysia-sun"><span /></div>
      <div className="elysia-distant-ridge" />
      <div className="elysia-architecture elysia-architecture--back"><i /><i /><i /></div>
      <div className="elysia-architecture elysia-architecture--front"><i /><i /><i /></div>
      <div className="elysia-reflection" />
      <div className="elysia-ground" />
      <div className="elysia-scene-label mono">{CHAPTERS[chapterAt(progress)].time}</div>
      <div className="elysia-scene-grain" />
    </div>
  );
}

export default function Story() {
  const sec = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [ch, setCh] = useState(0);
  const reduced = useReducedMotion();
  const mobile = useMedia("(max-width: 767px)");

  useScrollProgress(sec, (v) => {
    setP(v);
    if (bar.current) bar.current.style.transform = `scaleX(${v})`;
    const c = chapterAt(v);
    setCh((old) => old === c ? old : c);
  }, "pinned");

  if (reduced) {
    return (
      <section ref={sec} id="story" className="section elysia-story" aria-labelledby="story-title">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div><p className="mono mb-5 text-xs tracking-[.22em] text-cobalt">A DIGITAL PRESENCE, IN ITS ELEMENT</p><h2 id="story-title" className="h-section">A better experience, <span className="serif text-silver">all day long.</span></h2><ol className="mt-9 space-y-7">{CHAPTERS.map((c) => <li key={c.n}><h3 className="font-display text-xl font-bold text-ivory">{c.title}</h3><p className="mt-2 text-silver/80">{c.text}</p></li>)}</ol></div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl"><LightScene progress={0.55} /></div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sec} id="story" aria-labelledby="story-title" className="elysia-story relative" style={{ height: mobile ? "340svh" : "420svh" }}>
      <div className="elysia-sticky sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <LightScene progress={p} />
        <div className="wrap relative z-10 grid flex-1 grid-cols-1 items-end gap-8 pb-12 pt-[calc(var(--nav-h)+2rem)] md:grid-cols-12 md:items-center md:pb-16">
          <div className="md:col-span-5 md:col-start-1">
            <p className="mono mb-6 text-[.65rem] tracking-[.24em] text-silver/75">A DIGITAL PRESENCE, IN ITS ELEMENT</p>
            <h2 id="story-title" className="sr-only">A better digital experience, all day long</h2>
            <div className="relative min-h-[15rem] sm:min-h-[17rem] md:min-h-[22rem]">
              {CHAPTERS.map((c, i) => <article key={c.n} aria-hidden={ch !== i} className={`absolute inset-0 transition-all duration-700 ease-[var(--ease-wira)] ${ch === i ? "translate-y-0 opacity-100" : ch > i ? "-translate-y-7 opacity-0" : "translate-y-7 opacity-0"}`}>
                <span className="mono text-xs tracking-[.2em] text-cobalt">{c.n} / 04 — {c.label}</span>
                <h3 className="h-display mt-5 max-w-[12ch] text-balance text-[clamp(2.2rem,5vw,5rem)]">{c.title}</h3>
                <p className="mt-6 max-w-md text-base leading-[1.8] text-silver/85">{c.text}</p>
              </article>)}
            </div>
            <div className="mt-5 flex items-center gap-4">
              <div className="h-px flex-1 overflow-hidden bg-silver/25"><div ref={bar} className="h-full origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} /></div>
              <span className="mono text-[.65rem] tracking-[.2em] text-silver/70">SCROLL TO MOVE THROUGH THE DAY</span>
            </div>
          </div>
          <div className="hidden md:col-span-4 md:col-start-9 md:block"><div className="border-l border-silver/30 py-3 pl-6"><span className="mono text-[.62rem] tracking-[.22em] text-silver/65">WIRA DIGITAL STUDIO</span><p className="mt-4 max-w-[14rem] font-display text-lg leading-relaxed text-ivory/90">Thoughtful design. Purposeful technology. A clearer way forward.</p></div></div>
        </div>
      </div>
    </section>
  );
}
