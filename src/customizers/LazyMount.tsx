import { Suspense, lazy, useEffect, useRef, useState, type ComponentType } from "react";

/* Defers a customizer until it is close to the viewport, so it never competes
   with the opening animation, hero or first paint. The placeholder reserves the
   final height to avoid layout shift. */
const loaders = {
  garment: () => import("./GarmentCustomizer"),
  football: () => import("./BallCustomizer"),
} as const;
const cache: Partial<Record<keyof typeof loaders, ComponentType>> = {};
const get = (k: keyof typeof loaders) => (cache[k] ??= lazy(loaders[k]));

export default function LazyMount({ kind }: { kind: keyof typeof loaders }) {
  const host = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = host.current;
    if (on || !el) return;
    if (!("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  const Comp = on ? get(kind) : null;
  const holder = (
    <div className="grid min-h-[44rem] place-items-center lg:min-h-[40rem]" aria-busy="true">
      <span className="mono text-[0.68rem] uppercase tracking-[0.2em] text-silver/40">Loading</span>
    </div>
  );
  return <div ref={host}>{Comp ? <Suspense fallback={holder}><Comp /></Suspense> : holder}</div>;
}
