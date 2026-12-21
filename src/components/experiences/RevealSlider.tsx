"use client";
import { useRef, useState } from "react";
import { CapabilityVisual } from "../Previews";

export default function RevealSlider() {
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
