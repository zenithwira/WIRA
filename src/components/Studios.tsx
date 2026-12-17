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
  const uid = useId().replace(/:/g, "");
  const [view, setView] = useState<"front" | "back">("front");
  const [body, setBody] = useState("silver");
  const [trim, setTrim] = useState("cobalt");
  const [collar, setCollar] = useState<"crew" | "v">("crew");
  const [crest, setCrest] = useState("shield");
  const [label, setLabel] = useState<"woven" | "printed" | "none">("woven");
  const [name, setName] = useState("WIRA");
  const [num, setNum] = useState("10");
  const [xf, setXf] = useState(DEFAULT_XF);
  const [sel, setSel] = useState<El>("crest");
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ el: El; dx: number; dy: number } | null>(null);

  const bodyHex = hexOf(body);
  const trimHex = hexOf(trim);
  const ink = isLight(bodyHex) ? "#111318" : "#EEF0F3";

  const front = collar === "v" ? "L200,112 L130,40" : "Q200,98 130,40";
  const backC = "Q200,62 130,40";
  const shape = `M130,40 C112,42 101,47 90,55 L20,110 Q16,113 20,120 L55,170 L95,145 L95,386 Q200,407 305,386 L305,145 L345,170 L380,120 Q384,113 380,110 L310,55 C299,47 288,42 270,40 ${view === "back" ? backC : front} Z`;
  const collarStroke = view === "back" ? "M130,40 Q200,62 270,40" : collar === "v" ? "M130,40 L200,112 L270,40" : "M130,40 Q200,98 270,40";

  const pt = (e: React.PointerEvent) => {
    const s = svg.current!;
    const p = s.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    const m = s.getScreenCTM()!.inverse();
    const q = p.matrixTransform(m);
    return { x: q.x, y: q.y };
  };
  const down = (el: El) => (e: React.PointerEvent) => {
    e.preventDefault();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const q = pt(e);
    drag.current = { el, dx: xf[el].x - q.x, dy: xf[el].y - q.y };
    setSel(el);
  };
  const moveEl = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const q = pt(e);
    const x = Math.min(330, Math.max(70, q.x + d.dx));
    const y = Math.min(395, Math.max(48, q.y + d.dy));
    setXf((o) => ({ ...o, [d.el]: { ...o[d.el], x, y } }));
  };
  const up = () => (drag.current = null);
  const nudge = (el: El) => (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 3;
    const m: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (!m[e.key]) return;
    e.preventDefault();
    setXf((o) => ({ ...o, [el]: { ...o[el], x: o[el].x + m[e.key][0], y: o[el].y + m[e.key][1] } }));
  };

  const changeView = (v: "front" | "back") => {
    setView(v);
    setSel(v === "front" ? "crest" : "name");
  };
  const active = view === "front" ? (["crest"] as El[]) : (["name", "number"] as El[]);
  const cur = xf[sel];
  const setCur = (patch: Partial<Xf>) => setXf((o) => ({ ...o, [sel]: { ...o[sel], ...patch } }));
  const reset = () => {
    setBody("silver");
    setTrim("cobalt");
    setCollar("crew");
    setCrest("shield");
    setLabel("woven");
    setName("WIRA");
    setNum("10");
    setXf(DEFAULT_XF);
    setView("front");
    setSel("crest");
  };
  const summary = [
    "Customization preview (recreation of the Meridian Athletic Works studio)",
    `Body: ${nameOf(body)}`,
    `Trim (sleeves, collar, hem): ${nameOf(trim)}`,
    `Collar: ${collar === "v" ? "V-neck" : "Crew"}`,
    `Crest: ${CRESTS.find((c) => c.id === crest)!.label}`,
    `Neck label: ${label}`,
    `Back name / number: ${name || "—"} / ${num || "—"}`,
  ].join("\n");

  const t = { transition: "fill 520ms cubic-bezier(.22,1,.36,1)" };
  const elT = (e: El) => `translate(${xf[e].x} ${xf[e].y}) rotate(${xf[e].r}) scale(${xf[e].s})`;
  const ring = (e: El) => (sel === e ? { stroke: "#5f84ff", strokeDasharray: "4 3", strokeWidth: 1.2, fill: "rgba(95,132,255,0.08)" } : { fill: "transparent", stroke: "none" });

  return (
    <div className="panel grid gap-0 overflow-hidden lg:grid-cols-12">
      <div className="relative border-b border-silver/10 p-4 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(60%_60%_at_50%_45%,rgba(23,38,79,0.75),transparent)]" aria-hidden />
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div role="group" aria-label="Garment view" className="flex gap-2">
            {(["front", "back"] as const).map((v) => (
              <button key={v} type="button" className="chip" aria-pressed={view === v} onClick={() => changeView(v)}>
                {v === "front" ? "FRONT VIEW" : "BACK VIEW"}
              </button>
            ))}
          </div>
          <button type="button" className="chip" onClick={reset}>
            RESET
          </button>
        </div>
        <svg
          ref={svg}
          viewBox="0 0 400 440"
          className="garment-preview drag-surface relative z-10 mx-auto mt-2 w-full max-w-[30rem] select-none"
          role="group"
          aria-label={`Garment preview, ${view} view. Drag the highlighted elements to reposition them.`}
          onPointerMove={moveEl}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <defs>
            <clipPath id={`${uid}c`}>
              <path d={shape} />
            </clipPath>
            <linearGradient id={`${uid}s`} x1="0" x2="1">
              <stop offset="0" stopColor="#000" stopOpacity=".32" />
              <stop offset=".28" stopColor="#fff" stopOpacity=".06" />
              <stop offset=".6" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity=".34" />
            </linearGradient>
            <linearGradient id={`${uid}v`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".1" />
              <stop offset="1" stopColor="#000" stopOpacity=".22" />
            </linearGradient>
            <pattern id={`${uid}fabric`} width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M0 0 L8 8 M8 0 L0 8" stroke="#fff" strokeOpacity=".08" strokeWidth=".45" />
            </pattern>
          </defs>
          <ellipse cx="200" cy="428" rx="130" ry="9" fill="#000" opacity=".35" />
          <g clipPath={`url(#${uid}c)`}>
            <rect width="400" height="440" style={{ ...t, fill: bodyHex }} />
            <polygon points="112,48 20,110 55,170 95,145" style={{ ...t, fill: trimHex }} />
            <polygon points="288,48 380,110 345,170 305,145" style={{ ...t, fill: trimHex }} />
            <rect x="80" y="388" width="240" height="14" style={{ ...t, fill: trimHex }} />
            {/* soft fabric volume, panel shading and realistic fold highlights */}
            <path d="M96 146 C125 174 126 220 119 280 C115 326 121 366 139 398 L95 400 Z" fill="#000" opacity=".12" />
            <path d="M304 146 C275 174 274 220 281 280 C285 326 279 366 261 398 L305 400 Z" fill="#fff" opacity=".10" />
            <path d="M132 150 C148 210 143 294 157 384" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="7" />
            <path d="M268 150 C252 210 257 294 243 384" fill="none" stroke="#000" strokeOpacity=".13" strokeWidth="8" />
            <path d="M110 65 Q145 110 152 164 M290 65 Q255 110 248 164" fill="none" stroke="#fff" strokeOpacity=".15" strokeWidth="3" />
            <path d="M110 150 Q200 178 290 150" fill="none" stroke="#000" strokeOpacity=".12" strokeWidth="2" />
            <path d="M104 385 Q200 402 296 385" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="2" />
            <path d="M112,48 L95,145 M288,48 L305,145" stroke="#000" strokeOpacity=".32" strokeWidth="2" fill="none" />
            <path d="M94 151 L55 170 M306 151 L345 170" stroke="#fff" strokeOpacity=".24" strokeWidth="2" fill="none" />
            <rect width="400" height="440" fill={`url(#${uid}s)`} />
            <rect width="400" height="440" fill={`url(#${uid}v)`} />
            <rect width="400" height="440" fill={`url(#${uid}fabric)`} opacity=".38" />
            <path d="M150,170 Q160,260 148,380 M250,170 Q240,260 252,380" stroke="#000" strokeOpacity=".09" strokeWidth="12" fill="none" />
            <path d="M152 168 Q165 260 156 376 M248 168 Q235 260 244 376" stroke="#fff" strokeOpacity=".12" strokeWidth="3" fill="none" />
            <path d="M98 155 Q112 170 126 175 M302 155 Q288 170 274 175" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.5" />
          </g>
          <path d={collarStroke} fill="none" strokeWidth="10" style={{ stroke: trimHex, transition: "stroke 520ms cubic-bezier(.22,1,.36,1)" }} />
          <path d={shape} fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.2" />

          {/* collar & tag detail */}
          {view === "back" && label === "woven" && (
            <g>
              <rect x="188" y="60" width="24" height="14" rx="1" fill="#eef0f3" stroke="#000" strokeOpacity=".3" />
              <text x="200" y="70" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="6" fill="#111318" letterSpacing=".5">
                MAW
              </text>
            </g>
          )}
          {view === "back" && label === "printed" && (
            <text x="200" y="70" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="6.5" fill={ink} opacity=".85" letterSpacing=".8">
              WIRA
            </text>
          )}

          {view === "front" && crest !== "none" && (
            <g transform={elT("crest")} onPointerDown={down("crest")} className="cursor-grab active:cursor-grabbing" tabIndex={0} role="button" aria-label="Crest — drag or use arrow keys to move" onKeyDown={nudge("crest")} onFocus={() => setSel("crest")}>
              <rect x="-26" y="-26" width="52" height="56" rx="4" {...ring("crest")} />
              <Crest kind={crest} fill={trimHex} ink={isLight(trimHex) ? "#111318" : "#EEF0F3"} />
            </g>
          )}
          {view === "back" && (
            <>
              {name && (
                <g transform={elT("name")} onPointerDown={down("name")} className="cursor-grab active:cursor-grabbing" tabIndex={0} role="button" aria-label="Player name — drag or use arrow keys to move" onKeyDown={nudge("name")} onFocus={() => setSel("name")}>
                  <rect x="-80" y="-24" width="160" height="34" rx="4" {...ring("name")} />
                  <text textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize={name.length > 9 ? 17 : 22} letterSpacing="4" fill={ink}>
                    {name.toUpperCase()}
                  </text>
                </g>
              )}
              {num && (
                <g transform={elT("number")} onPointerDown={down("number")} className="cursor-grab active:cursor-grabbing" tabIndex={0} role="button" aria-label="Player number — drag or use arrow keys to move" onKeyDown={nudge("number")} onFocus={() => setSel("number")}>
                  <rect x="-70" y="-112" width="140" height="130" rx="4" {...ring("number")} />
                  <text textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="150" fill={ink}>
                    {num}
                  </text>
                </g>
              )}
            </>
          )}
          {/* hem tag detail, front: small flag label */}
          {view === "front" && <rect x="96" y="372" width="9" height="14" fill="#eef0f3" opacity=".85" stroke="#000" strokeOpacity=".25" />}
        </svg>
        <p className="relative z-10 text-center text-xs text-silver/60">
          {view === "front" ? "Drag the crest to reposition it." : "Drag the name and number to reposition them."} Arrow keys also work when an element is focused.
        </p>
      </div>

      <div className="space-y-7 p-5 sm:p-8 lg:col-span-5">
        <Group legend="Primary colour" hint={nameOf(body)}>
          <div className="flex flex-wrap gap-2.5">
            {GARMENT_COLOURS.map((c) => (
              <button key={c.id} type="button" className="swatch" style={{ background: c.hex }} aria-pressed={body === c.id} aria-label={`Primary colour ${c.name}`} onClick={() => setBody(c.id)} />
            ))}
          </div>
        </Group>
        <Group legend="Sleeves, collar & hem" hint={nameOf(trim)}>
          <div className="flex flex-wrap gap-2.5">
            {GARMENT_COLOURS.map((c) => (
              <button key={c.id} type="button" className="swatch" style={{ background: c.hex }} aria-pressed={trim === c.id} aria-label={`Trim colour ${c.name}`} onClick={() => setTrim(c.id)} />
            ))}
          </div>
        </Group>
        <div className="grid gap-7 sm:grid-cols-2">
          <Group legend="Collar">
            <div className="flex gap-2">
              {(["crew", "v"] as const).map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={collar === c} onClick={() => setCollar(c)}>
                  {c === "crew" ? "CREW" : "V-NECK"}
                </button>
              ))}
            </div>
          </Group>
          <Group legend="Neck label" hint={view === "back" ? "" : "see back view"}>
            <div className="flex flex-wrap gap-2">
              {(["woven", "printed", "none"] as const).map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={label === c} onClick={() => { setLabel(c); setView("back"); setSel("name"); }}>
                  {c.toUpperCase()}
                </button>
              ))}
            </div>
          </Group>
        </div>
        <Group legend="Club shield / logo">
          <div className="flex flex-wrap gap-2">
            {CRESTS.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={crest === c.id} onClick={() => { setCrest(c.id); setView("front"); setSel("crest"); }}>
                {c.label.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              ["Chest left", 272],
              ["Chest centre", 200],
              ["Chest right", 128],
            ].map(([l, x]) => (
              <button key={l} type="button" className="chip" onClick={() => { setView("front"); setSel("crest"); setXf((o) => ({ ...o, crest: { ...o.crest, x: x as number, y: 112 } })); }}>
                {(l as string).toUpperCase()}
              </button>
            ))}
          </div>
        </Group>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mono text-[0.7rem] uppercase tracking-[0.2em] text-silver">Player name (back)</span>
            <input value={name} maxLength={12} onChange={(e) => { setName(e.target.value); setView("back"); setSel("name"); }} className="mt-2 w-full rounded-[var(--radius-wira)] border border-silver/25 bg-noir/70 px-4 py-3 text-ivory outline-none focus:border-silver focus:ring-2 focus:ring-cobalt/60" />
          </label>
          <label className="block">
            <span className="mono text-[0.7rem] uppercase tracking-[0.2em] text-silver">Number</span>
            <input value={num} maxLength={2} inputMode="numeric" onChange={(e) => { setNum(e.target.value.replace(/\D/g, "")); setView("back"); setSel("number"); }} className="mt-2 w-full rounded-[var(--radius-wira)] border border-silver/25 bg-noir/70 px-4 py-3 text-ivory outline-none focus:border-silver focus:ring-2 focus:ring-cobalt/60" />
          </label>
        </div>
        <Group legend={`Selected: ${sel === "crest" ? "crest" : sel === "name" ? "player name" : "number"}`} hint="scale · rotation">
          <div className="flex flex-wrap gap-2 pb-3">
            {active.map((e) => (
              <button key={e} type="button" className="chip" aria-pressed={sel === e} onClick={() => setSel(e)}>
                {e.toUpperCase()}
              </button>
            ))}
          </div>
          <label className="mono flex items-center gap-4 text-[0.7rem] text-silver/80">
            <span className="w-16">SCALE</span>
            <input type="range" min={0.6} max={1.8} step={0.05} value={cur.s} onChange={(e) => setCur({ s: +e.target.value })} aria-label="Scale" />
          </label>
          <label className="mono mt-2 flex items-center gap-4 text-[0.7rem] text-silver/80">
            <span className="w-16">ROTATE</span>
            <input type="range" min={-45} max={45} step={1} value={cur.r} onChange={(e) => setCur({ r: +e.target.value })} aria-label="Rotation" />
          </label>
        </Group>
        <div className="flex flex-col gap-3 border-t border-silver/10 pt-6 sm:flex-row">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => stashEnquiry(summary)}>
            Discuss a build like this
          </button>
          <a href="https://meridian-brown-theta.vercel.app/" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
            Open the real Meridian studio <Ext />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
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
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const [pattern, setPattern] = useState("classic");
  const [main, setMain] = useState("silver");
  const [accent, setAccent] = useState("cobalt");
  const [brand, setBrand] = useState("WIRA");
  const [rot, setRot] = useState({ yaw: 0.5, pitch: -0.25 });
  const [dragging, setDragging] = useState(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const mainHex = BALL_COLOURS.find((c) => c.id === main)!.hex;
  const accHex = BALL_COLOURS.find((c) => c.id === accent)!.hex;

  useEffect(() => {
    if (reduced || dragging) return;
    let raf = 0;
    const tick = () => {
      setRot((r) => ({ ...r, yaw: r.yaw + 0.004 }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, dragging]);

  const R = 92;
  const geo = useMemo(() => {
    const { yaw, pitch } = rot;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const rotate = (v: number[]) => {
      const x1 = v[0] * cy + v[2] * sy;
      const z1 = -v[0] * sy + v[2] * cy;
      return [x1, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp];
    };
    const proj = (v: number[]) => {
      const r = rotate(v);
      if (r[2] < 0) {
        const l = Math.hypot(r[0], r[1]) || 1;
        return { x: (r[0] / l) * R, y: (-r[1] / l) * R, z: r[2], back: true };
      }
      return { x: r[0] * R, y: -r[1] * R, z: r[2], back: false };
    };
    const seams: string[] = [];
    for (const [i, j] of EDGES) {
      let d = "";
      let pen = false;
      for (let s = 0; s <= 10; s++) {
        const t = s / 10;
        const v = norm([ICO[i][0] * (1 - t) + ICO[j][0] * t, ICO[i][1] * (1 - t) + ICO[j][1] * t, ICO[i][2] * (1 - t) + ICO[j][2] * t]);
        const p = proj(v);
        if (p.z > 0.02) {
          d += `${pen ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          pen = true;
        } else pen = false;
      }
      if (d) seams.push(d);
    }
    const pents: { d: string; z: number }[] = [];
    const alpha = 0.37;
    for (const v of ICO) {
      const c = rotate(v);
      if (c[2] < -0.45) continue;
      const ref = Math.abs(v[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      const t1 = norm(cross(v, ref));
      const t2 = cross(v, t1);
      const pts = Array.from({ length: 5 }, (_, k) => {
        const th = (k * 2 * Math.PI) / 5 + Math.PI / 10;
        const q = norm([0, 1, 2].map((a) => Math.cos(alpha) * v[a] + Math.sin(alpha) * (Math.cos(th) * t1[a] + Math.sin(th) * t2[a])));
        return proj(q);
      });
      pents.push({ d: "M" + pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join("L") + "Z", z: c[2] });
    }
    // equator band (latitude ±0.26 rad)
    const top: { x: number; y: number; z: number }[] = [];
    const bot: typeof top = [];
    for (let i = 0; i <= 48; i++) {
      const lon = (i / 48) * Math.PI * 2;
      const L = 0.26;
      const mk = (lat: number) => proj([Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]);
      const a = mk(L), b = mk(-L);
      if (a.z > 0.02 && b.z > 0.02) {
        top.push(a);
        bot.push(b);
      }
    }
    const band = top.length > 1 ? "M" + [...top, ...bot.reverse()].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join("L") + "Z" : "";
    // brand text anchor at lon 0, lat 0
    const bp = rotate([0, 0.0, 1]);
    const brandPos = { x: bp[0] * R, y: -bp[1] * R, z: bp[2] };
    return { seams, pents: pents.sort((a, b) => a.z - b.z), band, brandPos };
  }, [rot]);

  const sphere = pattern === "inverse" ? accHex : mainHex;
  const pentFill = pattern === "classic" ? accHex : pattern === "inverse" ? mainHex : pattern === "tonal" ? shade(mainHex, 0.68) : shade(mainHex, 0.55);
  const brandInk = isLight(pattern === "band" ? accHex : sphere) ? "#111318" : "#EEF0F3";

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    last.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!last.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setRot((r) => ({ yaw: r.yaw + dx * 0.012, pitch: Math.max(-1.1, Math.min(1.1, r.pitch + dy * 0.01)) }));
  };
  const onUp = () => {
    last.current = null;
    setDragging(false);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const m: Record<string, [number, number]> = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] };
    if (!m[e.key]) return;
    e.preventDefault();
    setRot((r) => ({ yaw: r.yaw + m[e.key][0], pitch: Math.max(-1.1, Math.min(1.1, r.pitch + m[e.key][1])) }));
  };

  const summary = [
    "Customization preview (recreation of the FORZA football Customization Studio)",
    `Panel design: ${PATTERNS.find((p) => p.id === pattern)!.label}`,
    `Main colour: ${BALL_COLOURS.find((c) => c.id === main)!.name}`,
    `Accent colour: ${BALL_COLOURS.find((c) => c.id === accent)!.name}`,
    `Brand name: ${brand || "—"}`,
  ].join("\n");

  const Swatches = ({ value, set, label }: { value: string; set: (v: string) => void; label: string }) => (
    <div className="flex flex-wrap gap-2.5">
      {BALL_COLOURS.map((c) => (
        <button key={c.id} type="button" className="swatch" style={{ background: c.hex }} aria-pressed={value === c.id} aria-label={`${label} ${c.name}`} onClick={() => set(c.id)} />
      ))}
    </div>
  );

  return (
    <div className="panel grid gap-0 overflow-hidden lg:grid-cols-12">
      <div className="relative order-1 border-b border-silver/10 p-4 sm:p-8 lg:order-2 lg:col-span-7 lg:border-b-0 lg:border-l">
        <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_48%,rgba(23,38,79,0.8),transparent)]" aria-hidden />
        <svg
          viewBox="-120 -120 240 250"
          className={`football-preview drag-surface relative mx-auto w-full max-w-[30rem] select-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
          role="img"
          aria-label="Football preview. Drag, or use the arrow keys, to rotate the ball."
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <defs>
            <radialGradient id={`${uid}g`} cx=".36" cy=".3" r=".85">
              <stop offset="0" stopColor="#fff" stopOpacity=".5" />
              <stop offset=".35" stopColor="#fff" stopOpacity="0" />
              <stop offset=".75" stopColor="#000" stopOpacity=".25" />
              <stop offset="1" stopColor="#000" stopOpacity=".7" />
            </radialGradient>
            <clipPath id={`${uid}k`}>
              <circle r={R} />
            </clipPath>
          </defs>
          <ellipse cx="0" cy="112" rx="70" ry="7" fill="#000" opacity=".45" />
          <g clipPath={`url(#${uid}k)`}>
            <circle r={R} fill={sphere} style={{ transition: "fill 400ms" }} />
            {pattern === "band" && geo.band && <path d={geo.band} fill={accHex} style={{ transition: "fill 400ms" }} />}
            <g fill="none" stroke="#000" strokeOpacity=".38" strokeWidth="1.2" strokeLinecap="round">
              {geo.seams.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
            {geo.pents.map((p, i) => (
              <path key={i} d={p.d} fill={pentFill} stroke="#000" strokeOpacity=".45" strokeWidth="1.2" strokeLinejoin="round" style={{ transition: "fill 400ms" }} />
            ))}
            {brand && geo.brandPos.z > 0.15 && (
              <text
                transform={`translate(${geo.brandPos.x.toFixed(1)} ${geo.brandPos.y.toFixed(1)}) scale(${geo.brandPos.z.toFixed(3)} 1)`}
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Manrope, sans-serif"
                fontWeight="800"
                fontSize="15"
                letterSpacing="3"
                fill={brandInk}
                opacity={Math.min(1, (geo.brandPos.z - 0.15) * 3)}
              >
                {brand.toUpperCase()}
              </text>
            )}
          </g>
          <circle r={R} fill={`url(#${uid}g)`} pointerEvents="none" />
        </svg>
        <p className="relative text-center text-xs text-silver/60">Drag to rotate · arrow keys also work</p>
      </div>

      <div className="order-2 space-y-7 p-5 sm:p-8 lg:order-1 lg:col-span-5">
        <Group legend="1 · Panel design">
          <div className="flex flex-wrap gap-2">
            {PATTERNS.map((p) => (
              <button key={p.id} type="button" className="chip" aria-pressed={pattern === p.id} onClick={() => setPattern(p.id)}>
                {p.label.toUpperCase()}
              </button>
            ))}
          </div>
        </Group>
        <Group legend="2 · Main colour" hint={BALL_COLOURS.find((c) => c.id === main)!.name}>
          <Swatches value={main} set={setMain} label="Main colour" />
        </Group>
        <Group legend="3 · Accent colour" hint={BALL_COLOURS.find((c) => c.id === accent)!.name}>
          <Swatches value={accent} set={setAccent} label="Accent colour" />
        </Group>
        <label className="block">
          <span className="mono text-[0.7rem] uppercase tracking-[0.2em] text-silver">4 · Brand name</span>
          <input value={brand} maxLength={10} onChange={(e) => setBrand(e.target.value)} className="mt-2 w-full rounded-[var(--radius-wira)] border border-silver/25 bg-noir/70 px-4 py-3 text-ivory outline-none focus:border-silver focus:ring-2 focus:ring-cobalt/60" />
        </label>
        <dl className="mono grid grid-cols-2 gap-x-4 gap-y-1 border-t border-silver/10 pt-5 text-[0.72rem] text-silver/80">
          <dt className="text-silver/50">DESIGN</dt>
          <dd>{PATTERNS.find((p) => p.id === pattern)!.label}</dd>
          <dt className="text-silver/50">COLOURS</dt>
          <dd>
            {BALL_COLOURS.find((c) => c.id === main)!.name} / {BALL_COLOURS.find((c) => c.id === accent)!.name}
          </dd>
          <dt className="text-silver/50">BRAND</dt>
          <dd>{brand || "—"}</dd>
        </dl>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => stashEnquiry(summary)}>
            Discuss a build like this
          </button>
          <a href="https://forza-lovat.vercel.app/" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
            Open the real FORZA studio <Ext />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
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
