import { useRef, useState } from "react";
import { interp, useMedia, useReducedMotion, useScrollProgress, LOGO, Mark } from "../lib";
import { IMG } from "../assets";

export const CHAPTERS = [
  { n: "01", label: "Signal", title: "Make the signal impossible to miss.", text: "Every business has something worth showing. WIRA gives that value a distinctive visual identity — clear, confident and recognisable." },
  { n: "02", label: "Identity", title: "One identity. A thousand possibilities.", text: "A strong identity holds its form while adapting to every screen, product, message and interaction." },
  { n: "03", label: "Experience", title: "Let the experience take shape.", text: "We turn identity into purposeful digital experiences: websites, product journeys and information people can actually use." },
  { n: "04", label: "Impact", title: "Bring every detail into focus.", text: "When the story is clear and the next step is obvious, a digital experience can move a business forward." },
];
const chapterAt = (p: number) => (p < 0.24 ? 0 : p < 0.5 ? 1 : p < 0.76 ? 2 : 3);

function Stage({ progress }: { progress: number }) {
  const fluid = Math.sin(progress * Math.PI);
  const turbulence = 0.012 + fluid * 0.018;
  const displacement = 2 + fluid * 25;
  const b1x = interp(progress, [[0, -150], [0.24, -62], [0.5, -12], [0.76, 0], [1, 0]]);
  const b1y = interp(progress, [[0, 90], [0.24, 34], [0.5, 8], [0.76, 0], [1, 0]]);
  const b2x = interp(progress, [[0, 150], [0.24, 65], [0.5, 12], [0.76, 0], [1, 0]]);
  const b2y = interp(progress, [[0, -95], [0.24, -32], [0.5, -7], [0.76, 0], [1, 0]]);
  const triX = interp(progress, [[0, 90], [0.24, 40], [0.5, 7], [0.76, 0], [1, 0]]);
  const triY = interp(progress, [[0, -130], [0.24, -48], [0.5, -8], [0.76, 0], [1, 0]]);
  const reveal = interp(progress, [[0, 0], [0.52, 0], [0.76, 1], [1, 1]]);
  const stretch = 1 + fluid * 0.06;
  const wordOpacity = interp(progress, [[0, 0], [0.68, 0], [0.84, 1], [1, 1]]);
  return (
    <svg viewBox="0 0 800 560" className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label="The WIRA logo flows from separate elements into its complete identity as the story progresses.">
      <defs>
        <linearGradient id="wira-liquid-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0F3F7" />
          <stop offset=".48" stopColor="#B7C1CC" />
          <stop offset="1" stopColor="#738196" />
        </linearGradient>
        <linearGradient id="wira-liquid-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5F84FF" />
          <stop offset="1" stopColor="#3153CE" />
        </linearGradient>
        <filter id="wira-liquid-glow" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="wira-liquid-distort" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency={turbulence} numOctaves="2" seed="8" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={displacement} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="wira-liquid-soft" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      <ellipse cx="400" cy="270" rx="245" ry="150" fill="#3153CE" opacity={0.10 + fluid * 0.12} filter="url(#wira-liquid-glow)" />
      <path d="M90 300 C210 210 280 360 400 280 S610 180 710 270" fill="none" stroke="url(#wira-liquid-blue)" strokeWidth={2 + fluid * 16} opacity={0.12 + fluid * 0.2} filter="url(#wira-liquid-soft)" />
      <g transform="translate(208 160) scale(1.0 1.0)" filter="url(#wira-liquid-glow)" opacity={0.55 + reveal * 0.2}>
        <polygon points={LOGO.bar1} fill="#B7C1CC" transform={`translate(${b1x} ${b1y}) rotate(${interp(progress, [[0,-24],[.5,-3],[1,0]])} 112 100) scale(${stretch})`} />
        <polygon points={LOGO.bar2} fill="#B7C1CC" transform={`translate(${b2x} ${b2y}) rotate(${interp(progress, [[0,22],[.5,2],[1,0]])} 210 100) scale(${stretch})`} />
        <polygon points={LOGO.triangle} fill="#3153CE" transform={`translate(${triX} ${triY}) rotate(${interp(progress, [[0,38],[.5,4],[1,0]])} 326 64) scale(${stretch})`} />
      </g>
      <g transform="translate(208 160)" filter="url(#wira-liquid-distort)">
        <polygon points={LOGO.bar1} fill="url(#wira-liquid-silver)" transform={`translate(${b1x} ${b1y}) rotate(${interp(progress, [[0,-24],[.5,-3],[1,0]])} 112 100) scale(${stretch})`} />
        <polygon points={LOGO.bar2} fill="url(#wira-liquid-silver)" transform={`translate(${b2x} ${b2y}) rotate(${interp(progress, [[0,22],[.5,2],[1,0]])} 210 100) scale(${stretch})`} />
        <polygon points={LOGO.triangle} fill="url(#wira-liquid-blue)" transform={`translate(${triX} ${triY}) rotate(${interp(progress, [[0,38],[.5,4],[1,0]])} 326 64) scale(${stretch})`} />
      </g>
      <g opacity={wordOpacity} transform={`translate(0 ${interp(progress, [[0,30],[.7,20],[1,0]])})`}>
        <text x="400" y="425" textAnchor="middle" fill="#EEF0F3" fontFamily="Manrope, sans-serif" fontSize="68" fontWeight="700" letterSpacing="20">WIRA</text>
        <text x="400" y="462" textAnchor="middle" fill="#B7C1CC" fontFamily="IBM Plex Mono, monospace" fontSize="12" letterSpacing="7">DIGITAL STUDIO</text>
      </g>
      <path d="M180 500 H620" stroke="#B7C1CC" strokeOpacity=".18" />
      <path d="M180 500 H620" stroke="#3153CE" strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} />
    </svg>
  );
}

function DaylightScene({ progress }: { progress: number }) {
  const weight = (center: number, width: number) => Math.max(0, 1 - Math.abs(progress - center) / width);
  const morning = weight(0.08, 0.34);
  const daylight = weight(0.38, 0.34);
  const sunset = weight(0.68, 0.34);
  const night = weight(0.96, 0.34);
  return (
    <div className="wira-elysia-scene absolute inset-0 overflow-hidden" aria-hidden="true">
      <img src={IMG.archFacade} alt="" className="wira-elysia-architecture absolute inset-0 h-full w-full object-cover" style={{ filter: `brightness(${0.55 + daylight * 0.48 + morning * 0.12 - night * 0.18}) saturate(${0.55 + daylight * 0.22 + sunset * 0.22})` }} />
      <div className="wira-elysia-light wira-elysia-light--morning" style={{ opacity: morning * 0.82 }} />
      <div className="wira-elysia-light wira-elysia-light--day" style={{ opacity: daylight * 0.5 }} />
      <div className="wira-elysia-light wira-elysia-light--sunset" style={{ opacity: sunset * 0.82 }} />
      <div className="wira-elysia-light wira-elysia-light--night" style={{ opacity: night * 0.9 }} />
      <div className="wira-elysia-shade absolute inset-0" />
      <div className="wira-elysia-time mono absolute right-6 top-6 sm:right-10 sm:top-10">
        <span>{morning > daylight && morning > sunset && morning > night ? "MORNING LIGHT" : daylight > sunset && daylight > night ? "FULL DAYLIGHT" : sunset > night ? "LAST LIGHT" : "AFTER DARK"}</span>
        <span>SCENE / {String(Math.round(progress * 100)).padStart(2, "0")}</span>
      </div>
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

  useScrollProgress(
    sec,
    (v) => {
      if (reduced) return;
      setP(v);
      if (bar.current) bar.current.style.transform = `scaleX(${v})`;
      const c = chapterAt(v);
      setCh((o) => (o === c ? o : c));
    },
    "pinned",
  );

  if (reduced) {
    return (
      <section ref={sec} className="section wira-glow-section" aria-labelledby="sig-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 id="sig-title" className="h-section">
              One identity. <span className="serif text-silver">Four movements.</span>
            </h2>
            <ol className="mt-10 space-y-8">
              {CHAPTERS.map((c) => (
                <li key={c.n}>
                  <h3 className="mt-2 font-display text-xl font-bold text-ivory">{c.title}</h3>
                  <p className="mt-1 text-silver/80">{c.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative aspect-[800/560]" role="img" aria-label="WIRA logo identity" >
            <Stage progress={0.8} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sec} id="story" aria-labelledby="sig-title" className="wira-story relative" style={{ height: mobile ? "360svh" : "440svh" }}>
      <div className="wira-story-sticky sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-[calc(var(--nav-h)+0.5rem)]">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_45%,rgba(49,83,206,.18),transparent_48%),linear-gradient(180deg,#111318,#17264f40_48%,#111318)]" />
        <DaylightScene progress={p} />
        <div aria-hidden className="wira-story-watermark absolute -right-[10%] top-[10%] -z-10 h-[65%] w-[58%] opacity-[0.08]"><Mark className="h-full w-full" /></div>
        <div className="wrap flex min-h-0 flex-1 flex-col gap-5 pb-7 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="relative z-10 flex min-h-0 flex-[1.15] items-center lg:order-2 lg:col-span-7 lg:h-[72svh] lg:flex-none" role="img" aria-label="WIRA's logo transforms through a fluid scroll-driven sequence.">
            <div className="relative mx-auto aspect-[800/560] w-full max-w-[min(100%,54rem)]">
              <Stage progress={p} />
            </div>
          </div>
          <div className="relative z-10 flex-1 lg:order-1 lg:col-span-5 lg:flex-none">
            <h2 id="sig-title" className="sr-only">WIRA's identity, in four movements</h2>
            <div className="relative mt-5 min-h-[12rem] sm:min-h-[13rem] lg:mt-8 lg:min-h-[19rem]">
              {CHAPTERS.map((c, i) => (
                <div key={c.n} aria-hidden={ch !== i}
                  className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease-wira)] ${ch === i ? "translate-y-0 opacity-100" : ch > i ? "-translate-y-5 opacity-0" : "translate-y-5 opacity-0"}`}>
                  <h3 className="h-display text-balance text-[clamp(1.65rem,3.6vw,3.4rem)]">{c.title}</h3>
                  <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-silver/85 lg:mt-5 lg:text-base">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-4 lg:mt-6">
              <div className="h-px flex-1 overflow-hidden bg-silver/20">
                <div ref={bar} className="h-full origin-left bg-cobalt" style={{ transform: "scaleX(0)" }} />
              </div>
              <span className="mono text-[0.68rem] tracking-[0.2em] text-silver/70">SCROLL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
