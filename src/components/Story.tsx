import { useRef, useState } from "react";
import { useMedia, useReducedMotion, useScrollProgress } from "../lib";

export const CHAPTERS = [
  { n: "01", label: "First impression", title: "Attention is the beginning.", text: "A clear first impression gives people a reason to pause. We shape the first few seconds with intention, not noise." },
  { n: "02", label: "Understanding", title: "Clarity turns interest into intent.", text: "Products, capabilities and value should be easy to understand. We bring the important details into focus." },
  { n: "03", label: "Confidence", title: "Every detail builds confidence.", text: "A considered digital experience makes information feel organised, credible and effortless to explore." },
  { n: "04", label: "Action", title: "Make the next step feel natural.", text: "From a product question to a serious enquiry, every interaction should move the conversation forward." },
];
const chapterAt = (p: number) => (p < .24 ? 0 : p < .5 ? 1 : p < .76 ? 2 : 3);

function LightEnvironment({ progress }: { progress: number }) {
  const phase = chapterAt(progress);
  const sunX = 18 + progress * 64;
  const sunY = 23 + Math.sin(progress * Math.PI) * 22;
  return (
    <div className={`wira-light-world wira-light-world--${phase}`} style={{ "--world-progress": progress, "--sun-x": `${sunX}%`, "--sun-y": `${sunY}%` } as React.CSSProperties} aria-hidden="true">
      <div className="wira-world-sky" />
      <div className="wira-world-haze" />
      <div className="wira-world-sun" />
      <div className="wira-world-beam wira-world-beam--one" />
      <div className="wira-world-beam wira-world-beam--two" />
      <div className="wira-world-horizon" />
      <div className="wira-world-architecture">
        <div className="wira-world-plane wira-world-plane--back" />
        <div className="wira-world-plane wira-world-plane--left" />
        <div className="wira-world-plane wira-world-plane--right" />
        <div className="wira-world-plane wira-world-plane--floor" />
        <div className="wira-world-glass" />
        <div className="wira-world-column wira-world-column--one" />
        <div className="wira-world-column wira-world-column--two" />
        <div className="wira-world-column wira-world-column--three" />
        <div className="wira-world-reflection" />
      </div>
      <div className="wira-world-grain" />
      <div className="wira-world-label mono">LIGHT / FORM / EXPERIENCE</div>
      <div className="wira-world-time mono">{["08:12 AM", "11:40 AM", "05:26 PM", "09:18 PM"][phase]}</div>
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
    if (reduced) return;
    setP(v);
    if (bar.current) bar.current.style.transform = `scaleX(${v})`;
    const next = chapterAt(v);
    setCh((old) => old === next ? old : next);
  }, "pinned");

  if (reduced) {
    return (
      <section ref={sec} id="story" className="section wira-story-static" aria-labelledby="sig-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div><h2 id="sig-title" className="h-section">Good design <span className="serif text-silver">moves people.</span></h2>
            <ol className="mt-10 space-y-8">{CHAPTERS.map((c) => <li key={c.n}><p className="mono text-xs text-cobalt">{c.n} / {c.label}</p><h3 className="mt-2 font-display text-xl font-bold text-ivory">{c.title}</h3><p className="mt-2 text-silver/80">{c.text}</p></li>)}</ol>
          </div>
          <div className="relative min-h-[28rem]"><LightEnvironment progress={.55} /></div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sec} id="story" aria-labelledby="sig-title" className="wira-story wira-story--light relative" style={{ height: mobile ? "380svh" : "440svh" }}>
      <div className="wira-story-sticky sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="wrap relative z-10 flex min-h-0 flex-1 flex-col justify-between gap-5 pb-7 pt-[calc(var(--nav-h)+1.1rem)] lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-10">
          <div className="relative z-20 order-2 lg:order-1 lg:col-span-4">
            <p className="mono mb-5 text-[.65rem] tracking-[.24em] text-silver/55">THE WIRA POINT OF VIEW</p>
            <h2 id="sig-title" className="h-section max-w-[12ch] text-[clamp(2.1rem,4.1vw,4.2rem)] leading-[1.02]">Good design <span className="serif text-silver">moves people.</span></h2>
            <div className="relative mt-7 min-h-[9.5rem] lg:mt-12 lg:min-h-[14rem]">
              {CHAPTERS.map((c, i) => (
                <div key={c.n} aria-hidden={ch !== i} className={`absolute inset-0 transition-all duration-700 ease-[var(--ease-wira)] ${ch === i ? "translate-y-0 opacity-100" : ch > i ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0"}`}>
                  <p className="mono mb-3 text-[.65rem] tracking-[.2em] text-cobalt">{c.n} / {c.label}</p>
                  <h3 className="h-display max-w-[14ch] text-[clamp(1.35rem,2.2vw,2.1rem)] leading-tight">{c.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-[1.8] text-silver/75 lg:text-[.96rem]">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-4 lg:mt-8">
              <div className="h-px flex-1 overflow-hidden bg-silver/20"><div ref={bar} className="h-full origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} /></div>
              <span className="mono text-[.62rem] tracking-[.2em] text-silver/55">SCROLL TO MOVE THROUGH</span>
            </div>
          </div>
          <div className="relative order-1 min-h-0 flex-1 lg:order-2 lg:col-span-8 lg:h-[78svh] lg:flex-none">
            <LightEnvironment progress={p} />
          </div>
        </div>
      </div>
    </section>
  );
}
