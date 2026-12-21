"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { Mark } from "../../core/brand";

/** Live phone preview — the real site is only requested when the visitor asks for it, so it costs nothing by default. */
export function PhoneLive({ url, name, poster, posterAlt }: { url: string; name: string; poster?: StaticImageData; posterAlt?: string }) {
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
          <iframe className="phone__frame" style={{ transform: `scale(${scale})` }} src={url} title={`${name} website, live mobile preview`} loading="lazy" referrerPolicy="no-referrer" />
        ) : (
          <>
            {poster ? (
              <Image src={poster} alt={posterAlt ?? ""} sizes="280px" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-navy via-noir to-noir" aria-hidden>
                <Mark className="h-10 w-auto opacity-80" />
              </div>
            )}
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
