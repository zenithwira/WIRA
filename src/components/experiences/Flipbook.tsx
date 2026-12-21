"use client";
// @ts-nocheck
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { IMG } from "../../assets";
import { Ext, useMedia, useReducedMotion } from "../../lib";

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
          <Image src={d.img} sizes="(min-width:1024px) 50vw, 100vw" alt="" className={`h-full w-full object-cover ${dark ? "opacity-60" : ""}`} />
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

export default function Flipbook() {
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