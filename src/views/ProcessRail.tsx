"use client";
import { useRef, type ReactNode } from "react";
import { useScrollProgress } from "../core/hooks";

/** The vertical progress rail beside the process list. Only the rail is client-driven; the steps are server-rendered. */
export function ProcessRail({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  useScrollProgress(
    list,
    (p) => {
      if (fill.current) fill.current.style.transform = `scaleY(${Math.min(1, Math.max(0, (p - 0.12) / 0.62))})`;
    },
    "through",
  );
  return (
    <ol ref={list} className="relative lg:col-span-7">
      <div aria-hidden className="absolute bottom-6 left-[0.45rem] top-6 w-px bg-silver/15 sm:left-[0.6rem]">
        <div ref={fill} className="h-full origin-top bg-cobalt" style={{ transform: "scaleY(0)" }} />
      </div>
      {children}
    </ol>
  );
}
