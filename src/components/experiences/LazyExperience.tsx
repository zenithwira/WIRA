"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const MIN_H = {
  garment: "min-h-[44rem] lg:min-h-[40rem]",
  football: "min-h-[44rem] lg:min-h-[40rem]",
  catalogue: "min-h-[28rem] lg:min-h-[34rem]",
  interface: "min-h-[22rem] lg:min-h-[34rem]",
} as const;
type Kind = keyof typeof MIN_H;

function Holder({ kind, label, onLoad, busy }: { kind: Kind; label: string; onLoad?: () => void; busy?: boolean }) {
  return (
    <div className={`panel grid ${MIN_H[kind]} place-items-center p-6 text-center`} aria-busy={busy ? "true" : undefined}>
      <div>
        <span className="mono text-[0.68rem] uppercase tracking-[0.2em] text-silver/50">{busy ? "Loading" : "Interactive experience"}</span>
        {!busy && onLoad && (
          <div className="mt-5">
            <button type="button" onClick={onLoad} className="btn btn-ghost btn-sm">
              Load the {label}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* Each experience (and its dependencies) is a separate chunk, fetched only once the slot is near the viewport or the visitor asks for it. */
const loaders: Record<Kind, React.ComponentType> = {
  garment: dynamic(() => import("../../customizers/GarmentCustomizer"), { ssr: false, loading: () => <Holder kind="garment" label="" busy /> }),
  football: dynamic(() => import("../../customizers/BallCustomizer"), { ssr: false, loading: () => <Holder kind="football" label="" busy /> }),
  catalogue: dynamic(() => import("./Flipbook"), { ssr: false, loading: () => <Holder kind="catalogue" label="" busy /> }),
  interface: dynamic(() => import("./RevealSlider"), { ssr: false, loading: () => <Holder kind="interface" label="" busy /> }),
};

export function LazyExperience({ kind, label }: { kind: Kind; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = host.current;
    if (on || !el) return;
    if (!("IntersectionObserver" in window)) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  const Comp = loaders[kind];
  return <div ref={host}>{on ? <Comp /> : <Holder kind={kind} label={label} onLoad={() => setOn(true)} />}</div>;
}
