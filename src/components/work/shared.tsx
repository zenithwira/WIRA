import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "../../data";
import { Ext } from "../../lib";

export function Heading({ level, id, children, className = "" }: { level: 2 | 3; id: string; children: ReactNode; className?: string }) {
  const Tag = (level === 2 ? "h2" : "h3") as "h2";
  return (
    <Tag id={id} className={`ed-h2 ${className}`}>
      {children}
    </Tag>
  );
}

export function ProjectLinks({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary">
        Visit {p.id === "korven" ? "KORVEN" : "live website"} <Ext />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {p.loom && (
        <a href={p.loom} target="_blank" rel="noreferrer" className="btn btn-ghost">
          Watch walkthrough <Ext />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

export function Shot({ p, className = "", sizes, priority = false }: { p: Project; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <a href={p.live} target="_blank" rel="noreferrer" className={`shot rounded-[3px] shadow-[var(--shadow-panel)] ${className}`} aria-label={`Open the live ${p.name} website (opens in a new tab)`}>
      <Image src={p.image} alt={p.imageAlt} sizes={sizes} priority={priority} className="aspect-[16/10] h-full w-full object-cover object-top" />
      <span className="shot-pill" aria-hidden>
        Visit live site <Ext />
      </span>
    </a>
  );
}
