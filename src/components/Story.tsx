import { useEffect, useRef, useState } from "react";
import { CONTACT, useMedia, useReducedMotion, useScrollProgress } from "../lib";
import type { TrailsScene } from "../three/trails/TrailsScene";
import "../styles/story.css";

/**
 * STORY — "Chaos to Clarity".
 * One continuous generative light installation (see ../three/trails). Scroll
 * progress moves the same threads from tangle to direction to a composed
 * ribbon; the copy simply keeps pace.
 */
export const CHAPTERS = [
  { n: "01", label: "Discover", text: "Every great experience begins with a possibility." },
  { n: "02", label: "Shape", text: "Direction turns possibility into purpose." },
  { n: "03", label: "Create", text: "Thoughtful design brings every element together." },
  { n: "04", label: "Impact", text: "Every detail works towards something meaningful." },
] as const;
const chapterAt = (p: number) => (p < 0.135 ? 0 : p < 0.4 ? 1 : p < 0.655 ? 2 : 3);

/** Quiet static artwork if WebGL is unavailable: a bundle of fine threads. */
function ThreadsFallback() {
  const lines = Array.from({ length: 46 }, (_, i) => {
    const u = i / 45 - 0.5;
    const pts = Array.from({ length: 40 }, (_, j) => {
      const s = j / 39;
      const x = 40 + s * 920;
      const y = 300 + Math.sin(s * 5.2 + 0.6) * 70 + u * 150 * Math.cos(s * 9 + 0.5);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return { d: `M${pts.join(" L")}`, hero: Math.abs(u) < 0.012 };
  });
  return (
    <svg className="tr-fallback" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      {lines.map((l, i) => (
        <path key={i} d={l.d} fill="none" stroke={l.hero ? "#3153ce" : "#b7c1cc"} strokeOpacity={l.hero ? 0.95 : 0.3} strokeWidth={l.hero ? 1.6 : 0.7} />
      ))}
    </svg>
  );
}

function TrailsCanvas({ progress, reduced, mobile, eager }: { progress: React.MutableRefObject<number>; reduced: boolean; mobile: boolean; eager?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fail, setFail] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const wrap = host.current;
    if (!el || !wrap) return;
    let scene: TrailsScene | null = null;
    let dead = false;
    let raf = 0;
    const create = () => {
      import("../three/trails/TrailsScene")
        .then(({ TrailsScene }) => {
          if (dead) return;
          try {
            scene = new TrailsScene({ canvas: el, mobile, reduced });
          } catch {
            setFail(true);
            return;
          }
          scene.onContextLost = () => setFail(true);
          if (import.meta.env.DEV) (window as unknown as { __tr: unknown }).__tr = scene;
          scene.setProgress(progress.current);
          scene.renderOnce();
          // keep the scene fed with scroll progress without any React renders
          let lastP = -1;
          const feed = () => {
            if (progress.current !== lastP) {
              lastP = progress.current;
              scene?.setProgress(lastP);
            }
            raf = requestAnimationFrame(feed);
          };
          if (!reduced) raf = requestAnimationFrame(feed);
        })
        .catch(() => !dead && setFail(true));
    };
    let io: IntersectionObserver | null = null;
    if (eager || typeof IntersectionObserver === "undefined") create();
    else {
      io = new IntersectionObserver(
        (e) => {
          if (e.some((x) => x.isIntersecting)) {
            io?.disconnect();
            create();
          }
        },
        { rootMargin: "120% 0px" },
      );
      io.observe(wrap);
    }
    return () => {
      dead = true;
      io?.disconnect();
      cancelAnimationFrame(raf);
      scene?.dispose();
    };
  }, [progress, reduced, mobile, eager]);

  return (
    <div ref={host} className="tr-canvas-host" aria-hidden>
      {fail ? <ThreadsFallback /> : <canvas ref={canvas} className="tr-canvas" />}
    </div>
  );
}

export default function Story() {
  const sec = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const prog = useRef(0);
  const [ch, setCh] = useState(0);
  const reduced = useReducedMotion();
  const mobile = useMedia("(max-width: 767px)");

  useScrollProgress(sec, (v) => {
    if (reduced) return;
    prog.current = v;
    if (bar.current) bar.current.style.transform = `scaleX(${v})`;
    const next = chapterAt(v);
    setCh((old) => (old === next ? old : next));
  }, "pinned");

  if (reduced) {
    // Static, no scroll-jacking: the composed end-state plus the four chapters.
    prog.current = 0.92;
    return (
      <section ref={sec} id="story" className="section tr-static" aria-labelledby="sig-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 id="sig-title" className="h-section">
              Good design <span className="serif text-silver">moves people.</span>
            </h2>
            <ol className="mt-10 space-y-8">
              {CHAPTERS.map((c) => (
                <li key={c.n}>
                  <p className="mono text-xs text-cobalt">
                    {c.n} / {c.label}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-ivory">{c.text}</h3>
                </li>
              ))}
            </ol>
            <p className="serif mt-10 text-2xl text-silver">{CONTACT.tagline}</p>
          </div>
          <div className="tr-static__art">
            <TrailsCanvas progress={prog} reduced mobile={mobile} eager />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sec} id="story" aria-labelledby="sig-title" className="tr-story relative" style={{ height: mobile ? "430svh" : "540svh" }}>
      <div className="tr-sticky sticky top-0 h-[100svh] overflow-hidden">
        <TrailsCanvas progress={prog} reduced={false} mobile={mobile} />
        <div className="tr-shade" aria-hidden />
        <div className="wrap tr-grid relative z-10">
          <div className="tr-copy">
            <p className="mono tr-eyebrow">THE WIRA POINT OF VIEW</p>
            <h2 id="sig-title" className="h-section tr-title">
              Good design <span className="serif text-silver">moves people.</span>
            </h2>
            <div className="tr-chapters">
              {CHAPTERS.map((c, i) => (
                <div key={c.n} aria-hidden={ch !== i} className={`tr-chapter ${ch === i ? "is-on" : ch > i ? "is-past" : "is-next"}`}>
                  <p className="mono tr-chapter__label">
                    <span>{c.n}</span> / {c.label}
                  </p>
                  <h3 className="h-display tr-chapter__text">{c.text}</h3>
                  {i === 3 && <p className="serif tr-tagline">{CONTACT.tagline}</p>}
                </div>
              ))}
            </div>
            <div className="tr-progress">
              <div className="tr-progress__rail">
                <div ref={bar} className="tr-progress__bar" style={{ transform: "scaleX(0)" }} />
              </div>
              <span className="mono">SCROLL TO MOVE THROUGH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
