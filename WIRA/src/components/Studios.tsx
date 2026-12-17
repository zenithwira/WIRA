// @ts-nocheck
import { CustomizationStudioSection as MeridianFullStudio } from "../meridian/CustomizationStudio";
import { WiraFootballStudio } from "../forza/WiraFootballStudio";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { IMG } from "../assets";
import { Ext, useMedia, useReducedMotion } from "../lib";
import { CapabilityVisual } from "./Previews";

function stashEnquiry(text: string) {
  try {
    sessionStorage.setItem("wira-prefill", text);
  } catch {
    /* ignore */
  }
  window.history.pushState({}, "", "/contact");
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function Group({ legend, hint, children }: { legend: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-0 p-0">
      <legend className="mono mb-3 flex w-full items-baseline justify-between text-[0.7rem] uppercase tracking-[0.2em] text-silver">
        <span>{legend}</span>
        {hint && <span className="normal-case tracking-normal text-silver/60">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  );
}

/* =====================================================================
   MERIDIAN — garment customization (front / back, crest, draggable marks)
   Recreated from the observable behaviour of the live Meridian studio.
   ===================================================================== */
const GARMENT_COLOURS = [
  { id: "navy", name: "Midnight Navy", hex: "#17264F" },
  { id: "cobalt", name: "Cobalt Blue", hex: "#3153CE" },
  { id: "noir", name: "Noir Black", hex: "#111318" },
  { id: "silver", name: "Cool Silver", hex: "#B7C1CC" },
  { id: "ivory", name: "Soft Ivory", hex: "#EEF0F3" },
];
const hexOf = (id: string) => GARMENT_COLOURS.find((c) => c.id === id)!.hex;
const nameOf = (id: string) => GARMENT_COLOURS.find((c) => c.id === id)!.name;
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 150;
};
type El = "crest" | "name" | "number";
type Xf = { x: number; y: number; s: number; r: number };
const DEFAULT_XF: Record<El, Xf> = {
  crest: { x: 272, y: 112, s: 1, r: 0 },
  name: { x: 200, y: 126, s: 1, r: 0 },
  number: { x: 200, y: 282, s: 1, r: 0 },
};
const CRESTS = [
  { id: "shield", label: "Club Shield FC" },
  { id: "wing", label: "Athletics Wing" },
  { id: "star", label: "Star Emblem" },
  { id: "none", label: "No Crest" },
];

function Crest({ kind, fill, ink }: { kind: string; fill: string; ink: string }) {
  if (kind === "shield")
    return (
      <g>
        <path d="M-15,-17 H15 V3 Q15,17 0,24 Q-15,17 -15,3 Z" fill={fill} stroke={ink} strokeWidth="1.6" />
        <path d="M0,-17 V24" stroke={ink} strokeWidth="1.2" opacity=".6" />
        <polygon points="-7,-8 7,-8 0,2" fill={ink} opacity=".85" />
      </g>
    );
  if (kind === "wing")
    return (
      <g fill={fill} stroke={ink} strokeWidth="1.2">
        <path d="M-18,6 Q-12,-14 4,-12 Q-6,-8 -8,-2 Q0,-8 10,-6 Q0,-2 -2,3 Q4,-1 12,0 Q2,6 -4,10 Q-12,14 -18,6 Z" />
        <circle cx="12" cy="-6" r="2.2" fill={ink} stroke="none" />
      </g>
    );
  if (kind === "star")
    return (
      <polygon
        points="0,-18 5.3,-6 18,-5 8.5,3.5 11.3,16 0,9.5 -11.3,16 -8.5,3.5 -18,-5 -5.3,-6"
        fill={fill}
        stroke={ink}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    );
  return null;
}

export function MeridianStudio() {
  return <div className="wira-meridian-studio"><MeridianFullStudio /></div>;
}

/* =====================================================================
   FORZA — football Customization Studio (drag-to-rotate ball)
   ===================================================================== */
const BALL_COLOURS = [
  { id: "silver", name: "Cool Silver", hex: "#B7C1CC" },
  { id: "cobalt", name: "Cobalt Blue", hex: "#3153CE" },
  { id: "navy", name: "Midnight Navy", hex: "#17264F" },
  { id: "noir", name: "Noir Black", hex: "#111318" },
  { id: "ivory", name: "Soft Ivory", hex: "#EEF0F3" },
];
const PATTERNS = [
  { id: "classic", label: "Classic 32" },
  { id: "inverse", label: "Inverse 32" },
  { id: "band", label: "Equator Band" },
  { id: "tonal", label: "Tonal" },
];
const PHI = (1 + Math.sqrt(5)) / 2;
const norm = (v: number[]) => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
};
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const ICO = [
  [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
  [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
  [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1],
].map(norm);
const EDGES: [number, number][] = [];
for (let i = 0; i < 12; i++)
  for (let j = i + 1; j < 12; j++) {
    const d = ICO[i][0] * ICO[j][0] + ICO[i][1] * ICO[j][1] + ICO[i][2] * ICO[j][2];
    if (Math.abs(d - 1 / Math.sqrt(5)) < 0.01) EDGES.push([i, j]);
  }
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.round(Math.min(255, Math.max(0, ((n >> s) & 255) * k)));
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};

export function FootballStudio() {
  return <div className="wira-forza-studio"><WiraFootballStudio /></div>;
}

/* =====================================================================
   Digital catalogue flipbook (page structure modelled on Meridian's catalogues)
   ===================================================================== */
const PAGE_DEFS = [
  { k: "Front cover", h: "Product Catalogue", t: "Edition 01 · Sample", img: IMG.storyPart, dark: true },
  { k: "Welcome", h: "Made to specification.", t: "Approved materials, measurements and samples guide every production run. This sample shows how a catalogue can be read page by page.", img: IMG.materialMetal },
  { k: "Contents", h: "Contents", list: ["The collection", "Collection I", "Collection II", "Collection III", "Customisation options", "Specifications & ordering", "Contact & enquiries"] },
  { k: "The collection", h: "The collection", t: "A clear overview of every range, with the information a buyer needs first.", img: IMG.storyCatalogue },
  { k: "Collection I", h: "Collection I", t: "Reference · Material · Sizes · Options. Each product page links straight to an enquiry.", img: IMG.storyPart },
  { k: "Collection II", h: "Collection II", t: "Browse side by side on desktop, swipe one page at a time on a phone.", img: IMG.materialMetal },
  { k: "Collection III", h: "Collection III", t: "Zoom in on detail, jump from the contents, and keep your place.", img: IMG.archGlass },
  { k: "Customisation options", h: "Customisation options", list: ["Colour & finish", "Branding placement", "Labels & packaging", "Sampling"] },
  { k: "Specifications & ordering", h: "Specifications & ordering", t: "Structured tables, minimum quantities and lead-time notes — ready to carry into a request for quotation." },
  { k: "Contact & enquiries", h: "Start your enquiry", t: "The final page leads to a clear next step.", dark: true },
];

function CatalogPage({ i }: { i: number }) {
  const d = PAGE_DEFS[i] as { k: string; h: string; t?: string; img?: string; list?: string[]; dark?: boolean };
  const dark = d.dark;
  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-[7%] ${dark ? "bg-[#0c1530] text-ivory" : "bg-[#ece8e1] text-[#17264f]"}`} style={{ containerType: "inline-size" }}>
      {d.img && (
        <div className={`relative overflow-hidden ${dark ? "absolute inset-0 !m-0" : "mb-[5%] h-[38%]"}`}>
          <img src={d.img} alt="" loading="lazy" decoding="async" className={`h-full w-full object-cover ${dark ? "opacity-60" : ""}`} />
          {dark && <div className="absolute inset-0 bg-gradient-to-t from-[#0c1530] via-[#0c1530]/50 to-transparent" />}
        </div>
      )}
      <div className="relative">
        <p className="mono tracking-[0.2em] opacity-60" style={{ fontSize: "3cqw" }}>
          {d.k.toUpperCase()}
        </p>
        <p className="mt-[2%] font-display font-extrabold leading-[1.05] tracking-tight" style={{ fontSize: "7.4cqw" }}>
          {d.h}
        </p>
        {d.t && (
          <p className="mt-[3%] opacity-75" style={{ fontSize: "3.4cqw", lineHeight: 1.45 }}>
            {d.t}
          </p>
        )}
        {d.list && (
          <ul className="mt-[4%] space-y-[2%]" style={{ fontSize: "3.6cqw" }}>
            {d.list.map((x, n) => (
              <li key={x} className="flex justify-between border-b border-current/15 py-[1.2%]">
                <span>{x}</span>
                <span className="mono opacity-50">{String(n + 2).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mono relative opacity-50" style={{ fontSize: "2.8cqw" }}>
        {String(i + 1).padStart(2, "0")} · SAMPLE
      </p>
    </div>
  );
}

export function Flipbook() {
  const pages = useMemo(() => PAGE_DEFS.map((_, i) => <CatalogPage key={i} i={i} />), []);
  const FT = pages.length / 2;
  const mobile = useMedia("(max-width: 767px)");
  const [spread, setSpread] = useState(0);
  const [single, setSingle] = useState(0);
  const [dir, setDir] = useState(1);
  const touch = useRef<{ x: number; y: number; id: number } | null>(null);
  const max = mobile ? pages.length - 1 : FT;
  const curIdx = mobile ? single : spread;

  const go = useCallback(
    (d: number) => {
      if (mobile) {
        setDir(d > 0 ? 1 : -1);
        setSingle((i) => Math.min(pages.length - 1, Math.max(0, i + d)));
      } else setSpread((i) => Math.min(FT, Math.max(0, i + d)));
    },
    [mobile, pages.length, FT],
  );
  const goTo = (i: number) => {
    if (mobile) {
      setDir(i > single ? 1 : -1);
      setSingle(i);
    } else setSpread(i);
  };
  useEffect(() => {
    if (mobile) setSingle(spread === 0 ? 0 : spread * 2 - 1);
    else setSpread(Math.ceil(single / 2));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    else if (e.key === "Home") goTo(0);
    else if (e.key === "End") goTo(max);
  };
  const onDown = (e: React.PointerEvent) => {
    touch.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onUp = (e: React.PointerEvent) => {
    const s = touch.current;
    touch.current = null;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) return go(dx < 0 ? 1 : -1);
    if (!mobile && Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      if ((e.target as Element).closest("a,button")) return;
      const r = e.currentTarget.getBoundingClientRect();
      const right = e.clientX > r.left + r.width / 2;
      if (right && spread < FT) go(1);
      else if (!right && spread > 0) go(-1);
    }
  };
  const label = mobile ? `Page ${single + 1} of ${pages.length}` : spread === 0 ? "Cover" : spread === FT ? "Closing page" : `Pages ${spread * 2}–${spread * 2 + 1}`;

  return (
    <div className="panel p-5 sm:p-8">
      <div
        role="group"
        aria-roledescription="catalogue"
        aria-label="Interactive sample catalogue. Use the arrow keys or the buttons to turn pages."
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (touch.current = null)}
        className="mx-auto w-full max-w-[56rem] select-none rounded-[var(--radius-panel)] bg-[radial-gradient(60%_60%_at_50%_50%,rgb(23_38_79/0.7),transparent)] py-4 outline-offset-4 [touch-action:pan-y] sm:py-8"
      >
        {mobile ? (
          <div className="mx-auto aspect-[3/4] w-full max-w-[22rem] overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
            <div key={single} className={dir === 1 ? "fb-in-next h-full" : "fb-in-prev h-full"}>
              {pages[single]}
            </div>
          </div>
        ) : (
          <div className="relative mx-auto aspect-[3/2] w-full transition-transform duration-[900ms] ease-[var(--ease-inout)]" style={{ transform: `translateX(${spread === 0 ? "-25%" : spread === FT ? "25%" : "0"})` }}>
            <div className="absolute left-1/2 top-0 h-full w-1/2 [perspective:2600px]">
              {Array.from({ length: FT }, (_, i) => {
                const flipped = i < spread;
                return (
                  <div key={i} className="fb-leaf absolute inset-0 origin-left [transform-style:preserve-3d]" style={{ transform: `rotateY(${flipped ? -180 : 0}deg)`, zIndex: flipped ? i + 1 : FT - i }}>
                    <div className="absolute inset-0 overflow-hidden shadow-[0_30px_60px_-24px_rgba(0,0,0,0.85)] [backface-visibility:hidden]">
                      {pages[i * 2]}
                      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-black/25 to-transparent" />
                    </div>
                    <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      {pages[i * 2 + 1]}
                      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-black/25 to-transparent" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <div className="mt-6 flex flex-col items-center gap-5">
        <div className="flex w-full max-w-[26rem] flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <button type="button" className="btn btn-ghost btn-sm min-w-[7.5rem] disabled:opacity-35" onClick={() => go(-1)} disabled={curIdx === 0}>
            <svg className="h-4 w-4 rotate-180" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" /></svg>
            Previous
          </button>
          <span className="mono order-first basis-full text-center text-[0.72rem] tracking-[0.16em] text-silver sm:order-none sm:basis-auto" aria-live="polite">
            {label.toUpperCase()}
          </span>
          <button type="button" className="btn btn-primary btn-sm min-w-[7.5rem] disabled:opacity-35" onClick={() => go(1)} disabled={curIdx === max}>
            Next
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
        <div className="flex items-center gap-1" role="group" aria-label="Page indicators">
          {Array.from({ length: max + 1 }, (_, i) => (
            <button key={i} type="button" onClick={() => goTo(i)} aria-label={mobile ? `Go to page ${i + 1}` : `Go to spread ${i + 1}`} aria-current={curIdx === i ? "true" : undefined} className="grid h-9 w-6 place-items-center">
              <span className={`block h-1.5 rounded-full transition-all duration-500 ${curIdx === i ? "w-6 bg-cobalt" : "w-1.5 bg-silver/40"}`} />
            </button>
          ))}
        </div>
        <p className="text-center text-xs text-silver/60">
          {mobile ? "Swipe, or use the buttons." : "Click a page edge, drag, use the arrow keys, or use the buttons."} Sample content only — page structure modelled on Meridian's catalogues.
        </p>
      </div>
    </div>
  );
}

/* =====================================================================
   Structure → finished design reveal slider
   ===================================================================== */
export function RevealSlider() {
  const box = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(50);
  const [drag, setDrag] = useState(false);
  const setFrom = (x: number) => {
    const r = box.current!.getBoundingClientRect();
    setV(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };
  const down = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    setDrag(true);
    setFrom(e.clientX);
  };
  const up = (e: React.PointerEvent) => {
    setDrag(false);
    const t = e.currentTarget as Element;
    if (t.hasPointerCapture(e.pointerId)) t.releasePointerCapture(e.pointerId);
  };
  const key = (e: React.KeyboardEvent) => {
    const s = e.shiftKey ? 20 : 5;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setV((x) => Math.max(0, x - s));
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") setV((x) => Math.min(100, x + s));
    else if (e.key === "Home") setV(0);
    else if (e.key === "End") setV(100);
    else return;
    e.preventDefault();
  };
  return (
    <div className="panel p-4 sm:p-6">
      <div
        ref={box}
        role="slider"
        tabIndex={0}
        aria-label="Reveal slider: drag between the structural layer and the finished design"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v)}
        aria-valuetext={`${Math.round(v)}% finished design`}
        onPointerDown={down}
        onPointerMove={(e) => drag && setFrom(e.clientX)}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        className={`relative aspect-[16/10] w-full select-none overflow-hidden rounded-[10px] border border-silver/15 outline-offset-4 [touch-action:pan-y] ${drag ? "cursor-grabbing" : "cursor-ew-resize"}`}
      >
        <CapabilityVisual id="corporate" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <div className="absolute inset-0" style={{ filter: "grayscale(1) contrast(1.5) brightness(0.5)" }}>
            <CapabilityVisual id="corporate" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="absolute inset-0 bg-navy/80 mix-blend-multiply" />
          <div className="bg-grid absolute inset-0 opacity-80" style={{ backgroundSize: "40px 40px" }} />
          <div className="absolute inset-[6%] border border-dashed border-silver/50" />
          <div className="absolute left-[6%] top-[6%] h-[10%] w-[88%] border border-silver/50" />
          <div className="absolute bottom-[12%] left-[6%] h-[34%] w-[42%] border border-silver/50" />
          <span className="mono absolute left-[8%] top-[8%] text-[0.62rem] tracking-[0.2em] text-silver sm:text-xs">NAV</span>
          <span className="mono absolute bottom-[14%] left-[8%] text-[0.62rem] tracking-[0.2em] text-silver sm:text-xs">HERO / CTA</span>
        </div>
        <span className="mono pointer-events-none absolute bottom-3 left-3 rounded-sm bg-noir/85 px-2.5 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-silver">Structure</span>
        <span className="mono pointer-events-none absolute bottom-3 right-3 rounded-sm bg-noir/85 px-2.5 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-silver">Finished</span>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-ivory" style={{ left: `${v}%` }}>
          <span className={`absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ivory bg-cobalt text-white shadow-lg transition-transform ${drag ? "scale-110" : ""}`}>
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden><path d="M7 5 2 10l5 5M13 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" /></svg>
          </span>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-silver/60">Drag the handle, tap anywhere on the image, or use the arrow keys.</p>
    </div>
  );
}
